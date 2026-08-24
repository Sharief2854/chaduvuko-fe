// routes/studentRoutes.jsx
import React from "react";
import { Route } from "react-router-dom";
import StudentLayout from "../pages/student/layout/StudentLayout";
import StudentDashboard from "../pages/student/layout/StudentDashboard";
import StudentCourses from "../pages/student/courses/StudentCourses";
import StudentCourseDetails from "../pages/student/courses/StudentCourseDetails";
import EnrollCourse from "../pages/student/courses/EnrollCourse";
import MyCourses from "../pages/student/courses/MyCourses";
import TopicQuizzes from "../pages/student/courses/quiz/TopicQuizzes";
import StudentQuiz from "../pages/student/courses/quiz/StudentQuiz";
import QuizResult from "../pages/student/courses/quiz/QuizResult";
import StudentStandaloneQuizzes from "../pages/student/quiz/StudentStandaloneQuizzes";
import QuizAccessCode from "../pages/student/quiz/QuizAccessCode";
import TakeStandaloneQuiz from "../pages/student/quiz/TakeStandaloneQuiz";
import StandaloneQuizResult from "../pages/student/quiz/StandaloneQuizResult";
import QuizAttemptsHistory from "../pages/student/quiz/QuizAttemptsHistory";
import StudentProfile from "../pages/student/layout/StudentProfile";
import OnlineCompiler from "../pages/student/compiler/OnlineCompiler";
import StudentTasks from "../pages/student/tasks/StudentTasks";
import ResumeBuilderPage from "../features/student/resume/pages/ResumeBuilderPage";
import ResumeTemplatesPage from "../features/student/resume/pages/ResumeTemplatesPage";

export const studentRoutes = (
    <Route path="/student" element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="courses/:courseId" element={<StudentCourseDetails />} />
        <Route path="courses/enroll/:courseId" element={<EnrollCourse />} />
        <Route path="myCourses" element={<MyCourses />} />
        <Route path="myCourses/:courseId" element={<MyCourses />} />
        <Route path="courses/:courseId/quizzes/topic/:topicId" element={<TopicQuizzes />} />
        <Route path="courses/:courseId/quizzes/topic/:topicId/quizzes/:quizId" element={<StudentQuiz />} />
        <Route path="courses/:courseId/quizzes/topic/:topicId/quizzes/:quizId/quiz-result" element={<QuizResult />} />
        <Route path="standalone/quizzes" element={<StudentStandaloneQuizzes />} />
        <Route path="standalone/quizzes/:quizId/access" element={<QuizAccessCode />} />
        <Route path="standalone/quizzes/:quizId/take" element={<TakeStandaloneQuiz />} />
        <Route path="standalone/quizzes/:quizId/result" element={<StandaloneQuizResult />} />
        <Route path="standalone/quizzes/:quizId/attempts" element={<QuizAttemptsHistory />} />
        <Route path="coding-practice" element={<OnlineCompiler />} />
        <Route path="tasks" element={<StudentTasks />} />
        <Route path="resume-templates" element={<ResumeTemplatesPage />} />
        <Route path="resume-builder/templates" element={<ResumeTemplatesPage />} />
        <Route path="resume-builder" element={<ResumeBuilderPage />} />
        <Route path="profile" element={<StudentProfile />} />
    </Route>
);

export default studentRoutes;