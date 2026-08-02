// routes/trainerRoutes.jsx
import React from "react";
import { Route } from "react-router-dom";
import TrainerDashboard from "../pages/trainer/TrainerDashboard";
import TrainerLayout from "../pages/trainer/TrainerLayout";
import ManageCourses from "../pages/trainer/ManageCourses";
import AddCourse from "../pages/trainer/AddCourse";
import EditCourse from "../pages/trainer/EditCourse";
import CourseTopics from "../pages/trainer/CourseTopics";
import AddTopic from "../pages/trainer/AddTopic";
import EditTopic from "../pages/trainer/Topic/EditTopic";
import ManageTopicNotes from "../pages/trainer/ManageTopicNotes";
import TopicDetailsHub from "../pages/trainer/TopicDetailsHub";
import ManageQuizzes from "../pages/trainer/quiz/Managequizzes";
import AddQuiz from "../pages/trainer/quiz/AddQuiz";
import EditQuiz from "../pages/trainer/quiz/EditQuiz";
import ManageQuestions from "../pages/trainer/quiz/questions/ManageQuestions";
import AddQuestion from "../pages/trainer/quiz/questions/AddQuestion";
import EditQuestion from "../pages/trainer/quiz/questions/EditQuestion";
import StandaloneQuizDashboard from "../pages/trainer/StandaloneQuiz/StandaloneQuizDashboard";
import CreateStandaloneQuiz from "../pages/trainer/StandaloneQuiz/CreateStandaloneQuiz";
import ManageQuizQuestions from "../pages/trainer/StandaloneQuiz/ManageQuizQuestions";
import ManageQuizAccess from "../pages/trainer/StandaloneQuiz/ManageQuizAccess";
import AddEditStandaloneQuestion from "../pages/trainer/StandaloneQuiz/AddEditStandaloneQuestion";
import QuizAnalytics from "../pages/trainer/StandaloneQuiz/QuizAnalytics";
import StudentReports from "../pages/trainer/students/StudentReports";
import StudentReportDetails from "../pages/trainer/students/StudentReportDetails";
import TrainerProfile from "../pages/trainer/TrainerProfile";
import ManageBatches from "../pages/trainer/batches/ManageBatches";
import ManageTasks from "../pages/trainer/tasks/ManageTasks";

export const trainerRoutes = (
    <Route path="/trainer/dashboard" element={<TrainerLayout />}>
        <Route index element={<TrainerDashboard />} />
        <Route path="courses" element={<ManageCourses />} />
        <Route path="courses/add" element={<AddCourse />} />
        <Route path="courses/edit/:id" element={<EditCourse />} />
        <Route path="courses/topic/:courseId" element={<CourseTopics />} />
        <Route path="courses/:courseId/topics/add" element={<AddTopic />} />
        <Route path="courses/topic/edit/:courseId/:topicId" element={<EditTopic />} />
        <Route path="courses/topic/:courseId/:topicId/hub/*" element={<TopicDetailsHub />} />
        <Route path="courses/topic/:courseId/:topicId/notes" element={<ManageTopicNotes />} />
        <Route path="courses/topic/:courseId/:topicId/quizzes" element={<ManageQuizzes />} />
        <Route path="courses/topic/:courseId/:topicId/quizzes/add" element={<AddQuiz />} />
        <Route path="courses/topic/:courseId/:topicId/quizzes/edit/:quizId" element={<EditQuiz />} />
        <Route path="quizzes/:quizId/questions" element={<ManageQuestions />} />
        <Route path="quizzes/:quizId/questions/add" element={<AddQuestion />} />
        <Route path="quizzes/:quizId/questions/edit/:questionId" element={<EditQuestion />} />

        {/* standalone quizzes */}
        <Route path="standalone/quizzes" element={<StandaloneQuizDashboard />} />
        <Route path="standalone/quizzes/create" element={<CreateStandaloneQuiz />} />
        <Route path="standalone/quizzes/:quizId" element={<ManageQuizQuestions />} />
        <Route path="standalone/quizzes/:quizId/edit" element={<CreateStandaloneQuiz />} />
        <Route path="standalone/quizzes/:quizId/access" element={<ManageQuizAccess />} />
        <Route path="standalone/quizzes/:quizId/questions/add" element={<AddEditStandaloneQuestion />} />
        <Route path="standalone/quizzes/:quizId/questions/:questionId/edit" element={<AddEditStandaloneQuestion />} />
        <Route path="standalone/quizzes/:quizId/analytics" element={<QuizAnalytics />} />
        <Route path="students" element={<StudentReports />} />
        <Route path="students/:studentId/report" element={<StudentReportDetails />} />
        <Route path="batches" element={<ManageBatches />} />
        <Route path="tasks" element={<ManageTasks />} />
        <Route path="profile" element={<TrainerProfile />} />
    </Route>
);

export default trainerRoutes;