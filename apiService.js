// Save PHQ-9 submission in localStorage
const submitPHQ9 = async (userId, date, responses,) => {

  const submissions = JSON.parse(localStorage.getItem("phq9_submissions")) || [];

  const newSubmission = {
    userId,
    date,
    responses,
  };

  // Add new submission to the list
  submissions.push(newSubmission);
  localStorage.setItem("phq9_submissions", JSON.stringify(submissions));

  return newSubmission; // mimic API response
};

export { submitPHQ9 };
