
import Project from '../models/Project.js';
import Task from '../models/Task.js';

export async function getDashboardStats(req, res) {
  const ownerId = req.user._id;

  const [
    totalProjects,
    activeProjects,
    completedProjects,
    totalTasks,
    completedTasks,
    projects,
    taskProgress,
  ] = await Promise.all([
    Project.countDocuments({ owner: ownerId }),
    Project.countDocuments({ owner: ownerId, status: 'active' }),
    Project.countDocuments({ owner: ownerId, status: 'completed' }),
    Task.countDocuments({ owner: ownerId }),
    Task.countDocuments({ owner: ownerId, status: 'completed' }),

    Project.find({ owner: ownerId })
      .select('name status')
      .sort({ createdAt: -1 }),

    Task.aggregate([
      { $match: { owner: ownerId } },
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
      item.totalTasks === 0
        ? 0
        : Math.round((item.completedTasks / item.totalTasks) * 100),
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
      totalProjects,
      activeProjects,
      completedProjects,
      totalTasks,
      pendingTasks: totalTasks - completedTasks,
      completedTasks,
    },
    projectProgress,
  });
}
