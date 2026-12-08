import Project from '../models/Project.js';
import Task from '../models/Task.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import AppError from '../utils/AppError.js';

export async function getDashboardStats(req, res) {
  const membership = await WorkspaceMember.findOne({
    user: req.user._id,
  });

  if (!membership) {
    throw new AppError('Workspace membership not found', 403);
  }

  // Get every project in the user's workspace.
  const projects = await Project.find({
    workspace: membership.workspace,
  })
    .select('name status')
    .sort({ createdAt: -1 });

  const projectIds = projects.map((project) => project._id);

  // Count tasks belonging to those workspace projects.
  const [totalTasks, completedTasks, taskProgress] = await Promise.all([
    Task.countDocuments({
      project: { $in: projectIds },
    }),

    Task.countDocuments({
      project: { $in: projectIds },
      status: 'completed',
    }),

    Task.aggregate([
      {
        $match: {
          project: { $in: projectIds },
        },
      },
      {
        $group: {
          _id: '$project',
          totalTasks: { $sum: 1 },
          completedTasks: {
            $sum: {
              $cond: [{ $eq: ['$status', 'completed'] }, 1, 0],
            },
          },
        },
      },
    ]),
  ]);

  const progressMap = new Map(
    taskProgress.map((item) => [
      String(item._id),
      Math.round((item.completedTasks / item.totalTasks) * 100),
    ])
  );

  const projectProgress = projects.map((project) => ({
    _id: project._id,
    name: project.name,
    status: project.status,
    progress: progressMap.get(String(project._id)) ?? 0,
  }));

  res.json({
    success: true,
    stats: {
      totalProjects: projects.length,
      activeProjects: projects.filter(
        (project) => project.status === 'active'
      ).length,
      completedProjects: projects.filter(
        (project) => project.status === 'completed'
      ).length,
      totalTasks,
      pendingTasks: totalTasks - completedTasks,
      completedTasks,
    },
    projectProgress,
  });
}
