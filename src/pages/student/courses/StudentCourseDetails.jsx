import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    Box,
    CircularProgress,
    Typography,
} from "@mui/material";

import API from "../../../api/API";
import CourseContent from "./CourseContent";

function StudentCourseDetails() {
    const { courseId } = useParams();

    const [courseInfo, setCourseInfo] =
        useState(null);

    const [topics, setTopics] =
        useState([]);

    const [selectedTopic, setSelectedTopic] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        getCourseTopics();
    }, [courseId]);

    const getCourseTopics = async () => {
        try {
            setLoading(true);

            const response =
                await API.get(
                    `/student/courses/${courseId}/topics`
                );

            const topics =
                response.data.topics || [];

            setTopics(topics);

            setCourseInfo(
                response.data.course || null
            );

            // Select first unlocked/completed topic or first topic
            const unlockedTopic =
                topics.find(
                    (topic) =>
                        topic.status === "unlocked" ||
                        topic.status === "completed" ||
                        topic.status === "in_progress"
                ) || topics[0];

            setSelectedTopic(
                unlockedTopic || null
            );
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleTopicSelect = (
        topic
    ) => {
        if (
            topic.status === "locked"
        ) {
            alert(
                "Complete the previous topic to unlock this topic."
            );
            return;
        }

        setSelectedTopic(topic);
    };

    const handleNextTopic = () => {
        if (!selectedTopic) return;

        const currentIndex =
            topics.findIndex(
                (topic) =>
                    topic._id ===
                    selectedTopic._id
            );

        if (
            currentIndex === -1 ||
            currentIndex ===
            topics.length - 1
        )
            return;

        const nextTopic =
            topics[currentIndex + 1];

        if (
            nextTopic.status ===
            "locked"
        ) {
            alert(
                "Complete all quizzes in this topic to unlock the next topic."
            );
            return;
        }

        setSelectedTopic(nextTopic);
    };

    const handlePrevTopic = () => {
        if (!selectedTopic) return;

        const currentIndex =
            topics.findIndex(
                (topic) =>
                    topic._id ===
                    selectedTopic._id
            );

        if (currentIndex <= 0)
            return;

        setSelectedTopic(
            topics[currentIndex - 1]
        );
    };

    // Refresh topics after quiz completion
    const refreshCourse =
        async () => {
            await getCourseTopics();
        };

    if (loading) {
        return (
            <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
                gap={2}
            >
                <CircularProgress />

                <Typography
                    color="text.secondary"
                >
                    Loading course...
                </Typography>
            </Box>
        );
    }

    return (
        <CourseContent
            courseInfo={courseInfo}
            topics={topics}
            selectedTopic={
                selectedTopic
            }
            onTopicSelect={
                handleTopicSelect
            }
            onNextTopic={
                handleNextTopic
            }
            onPrevTopic={
                handlePrevTopic
            }
            refreshCourse={
                refreshCourse
            }
        />
    );
}

export default StudentCourseDetails;