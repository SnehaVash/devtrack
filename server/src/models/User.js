import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name must be at most 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      maxlength: [72, 'Password must be at most 72 characters'], // bcrypt ignores anything past 72 bytes
      select: false, // queries leave it out unless you use .select('+password')
    },
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      // Never send the password or Mongoose's __v version field in a response
      transform(doc, ret) {
        delete ret.password;
        delete ret.__v;
        delete ret.resetPasswordToken;
        delete ret.resetPasswordExpires;
        return ret;
      },
    },
  }
);

// Hash the password only when it is new or changed. Without this check, saving
// a name change would hash the existing hash again and lock the user out.
// (Mongoose 9 pre hooks are async functions and do not take next().)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Login (Phase 5) loads the user with .select('+password'), then calls this.
userSchema.methods.comparePassword = function (candidatePassword) {
  if (!this.password) {
    throw new Error('Password not loaded. Query with .select("+password").');
  }
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
