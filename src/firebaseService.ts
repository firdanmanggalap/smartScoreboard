import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import { db } from './firebaseConfig';

export interface RoundData {
  title: string;
  questionsID: { [key: string]: string };
  questionsEN: { [key: string]: string };
  answersID: { [key: string]: string };
  answersEN: { [key: string]: string };
  urls: { [key: string]: string };
}

// Mapping for questions and answers based on column and row indices
const getQuestionKeyID = (columnIndex: number, rowIndex: number): string => {
  const baseQuestions = [1, 6, 11, 16, 21]; // Starting question numbers for each column
  const questionNumber = baseQuestions[columnIndex] + rowIndex;
  return `q${questionNumber.toString().padStart(2, '0')}`;
};

const getAnswerKeyID = (columnIndex: number, rowIndex: number): string => {
  const baseAnswers = [1, 6, 11, 16, 21]; // Starting answer numbers for each column
  const answerNumber = baseAnswers[columnIndex] + rowIndex;
  return `a${answerNumber.toString().padStart(2, '0')}`;
};

export const getRoundData = async (round: string): Promise<RoundData | null> => {
  try {
    const roundDocRef = doc(db, 'rounds', round);
    const roundDocSnap = await getDoc(roundDocRef);

    if (!roundDocSnap.exists()) {
      console.log('Round document does not exist!');
      return null;
    }

    const title = roundDocSnap.data()?.title || round;

    // Get questions subcollection
    const questionsRef = collection(db, 'rounds', round, 'questions');
    const questionsSnap = await getDocs(questionsRef);
    const questionsID: { [key: string]: string } = {};
    const questionsEN: { [key: string]: string } = {};
    const urls: { [key: string]: string } = {};
    questionsSnap.forEach((doc) => {
      questionsID[doc.id] = doc.data().id || '';
      questionsEN[doc.id] = doc.data().en || '';
      urls[doc.id] = doc.data().url || '';
    });

    // Get answers subcollection
    const answersRef = collection(db, 'rounds', round, 'answer');
    const answersSnap = await getDocs(answersRef);
    console.log('Answers documents:', answersSnap.docs.map(doc => ({ id: doc.id, data: doc.data() })));
    const answersID: { [key: string]: string } = {};
    const answersEN: { [key: string]: string } = {};
    answersSnap.forEach((doc) => {
      answersID[doc.id] = doc.data().id || '';
      answersEN[doc.id] = doc.data().en || '';
    });

    return {
      title,
      questionsID,
      questionsEN,
      answersID,
      answersEN,
      urls
    };
  } catch (error) {
    console.error('Error getting round data:', error);
    return null;
  }
};

export const setRoundData = async (round: string, data: RoundData): Promise<void> => {
  try {
    // Set the main round document with title
    await setDoc(doc(db, 'rounds', round), { title: data.title });

    // Add questions to subcollection
    for (const [key, text] of Object.entries(data.questionsID)) {
      await setDoc(doc(db, 'rounds', round, 'questions', key), { id: text });
    }

    // Add answers to subcollection
    for (const [key, text] of Object.entries(data.answersID)) {
      await setDoc(doc(db, 'rounds', round, 'answers', key), { id: text });
    }

    console.log('Round data set successfully');
  } catch (error) {
    console.error('Error setting round data:', error);
  }
};

export const getQuestion = (roundData: RoundData | null, columnIndex: number, rowIndex: number): string => {
  if (!roundData || !roundData.questionsID) return 'Loading...';
  const key = getQuestionKeyID(columnIndex, rowIndex);
  console.log('Looking for question key:', key, 'Available keys:', Object.keys(roundData.questionsID));
  return roundData.questionsID[key] || 'Loading...';
};

export const getAnswer = (roundData: RoundData | null, columnIndex: number, rowIndex: number): string => {
  if (!roundData || !roundData.answersID) return 'Loading...';
  const key = getAnswerKeyID(columnIndex, rowIndex);
  console.log('Looking for answer key:', key, 'Available keys:', Object.keys(roundData.answersID));
  return roundData.answersID[key] || 'Loading...';
};

export const getQuestionEN = (roundData: RoundData | null, columnIndex: number, rowIndex: number): string => {
  if (!roundData || !roundData.questionsEN) return 'Loading...';
  const key = getQuestionKeyID(columnIndex, rowIndex);
  return roundData.questionsEN[key] || 'Loading...';
};

export const getAnswerEN = (roundData: RoundData | null, columnIndex: number, rowIndex: number): string => {
  if (!roundData || !roundData.answersEN) return 'Loading...';
  const key = getAnswerKeyID(columnIndex, rowIndex);
  return roundData.answersEN[key] || 'Loading...';
};

export const getUrl = (roundData: RoundData | null, columnIndex: number, rowIndex: number): string => {
  if (!roundData || !roundData.urls) return '';
  const key = getQuestionKeyID(columnIndex, rowIndex);
  return roundData.urls[key];
};
