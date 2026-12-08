import mongoose from 'mongoose';
import env from '../config/env.js';
import User from '../models/User.js';
import Workspace from '../models/Workspace.js';
import WorkspaceMember from '../models/WorkspaceMember.js';
import Project from '../models/Project.js';

async function migrateWorkspace() {
  try {
    await mongoose.connect(env.mongodbUri);
    console.log('Connected to MongoDB.');

    const admin = await User.findOne({ email: 'vanshika@gmail.co' });

    if (!admin) {
      throw new Error('Admin account not found.');
    }

    const workspace = await Workspace.findOne({
      name: 'DevTrack Workspace',
    });

    if (!workspace) {
      throw new Error('DevTrack Workspace not found. Run the initial migration first.');
    }

    // Assign Admin role to Vanshika.
    await WorkspaceMember.updateOne(
      { workspace: workspace._id, user: admin._id },
      { $set: { role: 'admin' } },
      { upsert: true }
    );

    // Remove the accidental membership created for Test One.
    const testUser = await User.findOne({ email: 'test1@example.com' });

    if (testUser) {
      await WorkspaceMember.deleteOne({
        workspace: workspace._id,
        user: testUser._id,
      });
    }

    // Keep all existing projects linked to the workspace.
    await Project.updateMany(
      { workspace: { $exists: false } },
      { $set: { workspace: workspace._id } }
    );

    // Set Vanshika as the workspace creator.
    workspace.createdBy = admin._id;
    await workspace.save();

    console.log('Workspace:', workspace.name);
    console.log('Admin:', admin.name, admin.email);
    console.log('Admin assignment completed successfully.');
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrateWorkspace();
