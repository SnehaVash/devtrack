import mongoose from 'mongoose';
import env from '../config/env.js';
import User from '../models/User.js';
import Workspace from '../models/Workspace.js';
import WorkspaceMember from '../models/WorkspaceMember.js';

async function addWorkspaceMember() {
  try {
    await mongoose.connect(env.mongodbUri);
    console.log('Connected to MongoDB.');

    const user = await User.findOne({
      email: 'devtrack.tester@example.com',
    });

    if (!user) {
      throw new Error('Test user not found. Check the registered email.');
    }

    const workspace = await Workspace.findOne({
      name: 'DevTrack Workspace',
    });

    if (!workspace) {
      throw new Error('DevTrack Workspace not found.');
    }

    await WorkspaceMember.updateOne(
      {
        workspace: workspace._id,
        user: user._id,
      },
      {
        $setOnInsert: {
          role: 'member',
        },
      },
      { upsert: true }
    );

    console.log('Member added successfully.');
    console.log('User:', user.email);
    console.log('Workspace:', workspace.name);
    console.log('Role: member');
  } catch (error) {
    console.error('Failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

addWorkspaceMember();
