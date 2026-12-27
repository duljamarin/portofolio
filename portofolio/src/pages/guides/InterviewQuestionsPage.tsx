import React from 'react';
import { interviewQuestions } from '../../data/guides/interviewQuestions';
import GuidePage from '../GuidePage';

const InterviewQuestionsPage: React.FC = () => <GuidePage guide={interviewQuestions} />;

export default InterviewQuestionsPage;
