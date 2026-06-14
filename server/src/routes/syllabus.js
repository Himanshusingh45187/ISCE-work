import express from 'express';
import { getSubjectsByClass, getChaptersBySubject, syllabusData } from '../data/icseSyllabus.js';

const router = express.Router();

// Get all available classes
router.get('/classes', (req, res) => {
  const classes = Object.keys(syllabusData).sort((a, b) => parseInt(b) - parseInt(a));
  res.json(classes);
});

// Get subjects for a specific class
router.get('/:classLevel', (req, res) => {
  const { classLevel } = req.params;
  const subjects = getSubjectsByClass(classLevel);
  
  if (!subjects.length) {
    return res.status(404).json({ error: `No syllabus data found for Class ${classLevel}` });
  }
  
  res.json(subjects);
});

// Get chapters for a specific subject in a class
router.get('/:classLevel/:subjectId', (req, res) => {
  const { classLevel, subjectId } = req.params;
  const chapters = getChaptersBySubject(classLevel, subjectId);
  
  if (!chapters.length) {
    return res.status(404).json({ error: `No chapters found for subject ${subjectId} in Class ${classLevel}` });
  }
  
  res.json(chapters);
});

export default router;
