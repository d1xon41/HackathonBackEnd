-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('parent', 'student');

-- CreateEnum
CREATE TYPE "MembershipStatus" AS ENUM ('active', 'pending', 'left');

-- CreateEnum
CREATE TYPE "AssignmentStatus" AS ENUM ('pending', 'in_progress', 'completed', 'overdue');

-- CreateEnum
CREATE TYPE "RecurrenceType" AS ENUM ('none', 'daily', 'weekly', 'monthly');

-- CreateTable
CREATE TABLE "User" (
    "user_id" TEXT NOT NULL,
    "user_fname" TEXT NOT NULL,
    "user_lname" TEXT NOT NULL,
    "user_username" TEXT NOT NULL,
    "user_role" "UserRole" NOT NULL,
    "user_created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_email" TEXT NOT NULL,
    "user_password" TEXT NOT NULL,
    "user_current_streak" INTEGER NOT NULL DEFAULT 0,
    "longest_streak" INTEGER NOT NULL DEFAULT 0,
    "user_experience" INTEGER NOT NULL DEFAULT 0,
    "user_points" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "User_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "Group" (
    "group_id" TEXT NOT NULL,
    "group_name" TEXT NOT NULL,
    "group_description" TEXT,
    "timezone" TEXT NOT NULL DEFAULT 'UTC',
    "group_created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "group_created_by" TEXT NOT NULL,

    CONSTRAINT "Group_pkey" PRIMARY KEY ("group_id")
);

-- CreateTable
CREATE TABLE "Group_Membership" (
    "group_membership_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "group_id" TEXT NOT NULL,
    "group_membership_joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "group_membership_status" "MembershipStatus" NOT NULL DEFAULT 'active',
    "group_membership_invited_by" TEXT,

    CONSTRAINT "Group_Membership_pkey" PRIMARY KEY ("group_membership_id")
);

-- CreateTable
CREATE TABLE "chore" (
    "chore_id" TEXT NOT NULL,
    "chore_created_by" TEXT NOT NULL,
    "chore_name" TEXT NOT NULL,
    "chore_description" TEXT,
    "chore_category" TEXT,
    "chore_recurrence_type" "RecurrenceType" NOT NULL DEFAULT 'none',
    "chore_created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chore_pkey" PRIMARY KEY ("chore_id")
);

-- CreateTable
CREATE TABLE "Task" (
    "task_id" TEXT NOT NULL,
    "chore_id" TEXT NOT NULL,
    "task_name" TEXT NOT NULL,
    "task_description" TEXT,
    "task_priority" TEXT,
    "task_points" INTEGER NOT NULL DEFAULT 0,
    "task_created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "task_is_optional" BOOLEAN NOT NULL DEFAULT false,
    "task_image" TEXT,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("task_id")
);

-- CreateTable
CREATE TABLE "Chore_Assignment" (
    "chore_assignment_id" TEXT NOT NULL,
    "chore_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "chore_recurrence_type" "RecurrenceType" NOT NULL DEFAULT 'none',
    "chore_assignment_start_date" TIMESTAMP(3) NOT NULL,
    "chore_assignment_end_date" TIMESTAMP(3),
    "chore_assignment_due_date" TIMESTAMP(3) NOT NULL,
    "chore_assignment_status" "AssignmentStatus" NOT NULL DEFAULT 'pending',

    CONSTRAINT "Chore_Assignment_pkey" PRIMARY KEY ("chore_assignment_id")
);

-- CreateTable
CREATE TABLE "Completions" (
    "completion_id" TEXT NOT NULL,
    "chore_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "approved_id" TEXT,
    "completed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completion_verified" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Completions_pkey" PRIMARY KEY ("completion_id")
);

-- CreateTable
CREATE TABLE "Expense" (
    "expense_id" TEXT NOT NULL,
    "group_id" TEXT NOT NULL,
    "expense_title" TEXT NOT NULL,
    "expense_description" TEXT,
    "expense_amount" DECIMAL(10,2) NOT NULL,
    "expense_date" TIMESTAMP(3) NOT NULL,
    "expense_category" TEXT,
    "expense_receipt" TEXT,
    "expense_created_by" TEXT NOT NULL,
    "expense_created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Expense_pkey" PRIMARY KEY ("expense_id")
);

-- CreateTable
CREATE TABLE "Rewards" (
    "reward_id" TEXT NOT NULL,
    "group_id" TEXT NOT NULL,
    "reward_title" TEXT NOT NULL,
    "cost" INTEGER NOT NULL,

    CONSTRAINT "Rewards_pkey" PRIMARY KEY ("reward_id")
);

-- CreateTable
CREATE TABLE "Redemption" (
    "redemption_id" TEXT NOT NULL,
    "reward_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "redeemed" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Redemption_pkey" PRIMARY KEY ("redemption_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_user_username_key" ON "User"("user_username");

-- CreateIndex
CREATE UNIQUE INDEX "User_user_email_key" ON "User"("user_email");

-- CreateIndex
CREATE UNIQUE INDEX "Group_Membership_user_id_group_id_key" ON "Group_Membership"("user_id", "group_id");

-- AddForeignKey
ALTER TABLE "Group" ADD CONSTRAINT "Group_group_created_by_fkey" FOREIGN KEY ("group_created_by") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Group_Membership" ADD CONSTRAINT "Group_Membership_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Group_Membership" ADD CONSTRAINT "Group_Membership_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "Group"("group_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chore" ADD CONSTRAINT "chore_chore_created_by_fkey" FOREIGN KEY ("chore_created_by") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_chore_id_fkey" FOREIGN KEY ("chore_id") REFERENCES "chore"("chore_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Chore_Assignment" ADD CONSTRAINT "Chore_Assignment_chore_id_fkey" FOREIGN KEY ("chore_id") REFERENCES "chore"("chore_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Chore_Assignment" ADD CONSTRAINT "Chore_Assignment_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Completions" ADD CONSTRAINT "Completions_chore_id_fkey" FOREIGN KEY ("chore_id") REFERENCES "chore"("chore_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Completions" ADD CONSTRAINT "Completions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Completions" ADD CONSTRAINT "Completions_approved_id_fkey" FOREIGN KEY ("approved_id") REFERENCES "User"("user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "Group"("group_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_expense_created_by_fkey" FOREIGN KEY ("expense_created_by") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rewards" ADD CONSTRAINT "Rewards_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "Group"("group_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Redemption" ADD CONSTRAINT "Redemption_reward_id_fkey" FOREIGN KEY ("reward_id") REFERENCES "Rewards"("reward_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Redemption" ADD CONSTRAINT "Redemption_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;
