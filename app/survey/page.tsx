'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface Question {
  type: string;
  question: string;
  options: string[];
  required: boolean;
}

interface Survey {
  _id: string;
  title: string;
  description: string;
  questions: Question[];
}

export default function SurveyPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (token) {
      fetchSurvey(token);
    }
  }, [token]);

  const fetchSurvey = async (token: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/survey-by-token/${token}`);
      const data = await res.json();
      
      if (res.ok && data.survey) {
        setSurvey(data.survey);
      } else {
        setMessage(data.error || 'Invalid or expired survey link');
      }
    } catch (error) {
      console.error('Error fetching survey:', error);
      setMessage('Invalid or expired survey link');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!survey || !token) return;

    setSubmitting(true);
    try {
      const responseAnswers = survey.questions.map((q, index) => ({
        questionId: index.toString(),
        question: q.question,
        answer: answers[index],
      }));

      const res = await fetch('http://localhost:5000/api/responses/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          surveyId: survey._id,
          answers: responseAnswers,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Thank you! Your survey response has been submitted successfully.');
      } else {
        setMessage(data.error || 'Failed to submit survey');
      }
    } catch (error) {
      setMessage('Error submitting survey');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <p>Loading survey...</p>
      </div>
    );
  }

  if (!survey) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <p>{message || 'Survey not found'}</p>
      </div>
    );
  }

  if (message) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>{message}</h2>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '800px', padding: '40px 20px' }}>
      <div className="card">
        <h1 style={{ marginBottom: '10px' }}>{survey.title}</h1>
        {survey.description && (
          <p style={{ color: '#666', marginBottom: '30px' }}>{survey.description}</p>
        )}

        <form onSubmit={handleSubmit}>
          {survey.questions.map((question, index) => (
            <div key={index} className="form-group" style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                {question.question}
                {question.required && <span style={{ color: 'red' }}> *</span>}
              </label>

              {question.type === 'text' && (
                <input
                  type="text"
                  value={answers[index] || ''}
                  onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                  required={question.required}
                  style={{ width: '100%', padding: '10px' }}
                />
              )}

              {question.type === 'textarea' && (
                <textarea
                  value={answers[index] || ''}
                  onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                  required={question.required}
                  rows={4}
                  style={{ width: '100%', padding: '10px' }}
                />
              )}

              {question.type === 'radio' && question.options?.map((option, optIndex) => (
                <div key={optIndex} style={{ marginBottom: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                      required={question.required}
                      style={{ marginRight: '8px' }}
                    />
                    {option}
                  </label>
                </div>
              ))}

              {question.type === 'checkbox' && question.options?.map((option, optIndex) => (
                <div key={optIndex} style={{ marginBottom: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                      type="checkbox"
                      value={option}
                      checked={(answers[index] || []).includes(option)}
                      onChange={(e) => {
                        const current = (answers[index] || []) as string[];
                        if (e.target.checked) {
                          setAnswers({ ...answers, [index]: [...current, option] });
                        } else {
                          setAnswers({ ...answers, [index]: current.filter(v => v !== option) });
                        }
                      }}
                      style={{ marginRight: '8px' }}
                    />
                    {option}
                  </label>
                </div>
              ))}

              {question.type === 'select' && (
                <select
                  value={answers[index] || ''}
                  onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                  required={question.required}
                  style={{ width: '100%', padding: '10px' }}
                >
                  <option value="">-- Select an option --</option>
                  {question.options?.map((option, optIndex) => (
                    <option key={optIndex} value={option}>{option}</option>
                  ))}
                </select>
              )}

              {question.type === 'rating' && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <label key={rating} style={{ cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={rating}
                        checked={answers[index] === rating.toString()}
                        onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                        required={question.required}
                        style={{ display: 'none' }}
                      />
                      <span style={{
                        display: 'inline-block',
                        padding: '8px 12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        backgroundColor: answers[index] === rating.toString() ? '#0070f3' : 'white',
                        color: answers[index] === rating.toString() ? 'white' : '#333',
                      }}>
                        {rating}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '15px', fontSize: '16px' }}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Survey'}
          </button>
        </form>
      </div>
    </div>
  );
}

