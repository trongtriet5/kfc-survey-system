'use client';

import { useEffect, useState } from 'react';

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
  status: string;
  questions: Question[];
}

export default function Surveys() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSurvey, setEditingSurvey] = useState<Survey | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'draft',
    questions: [] as Question[],
  });

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/surveys', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSurveys(data);
    } catch (error) {
      console.error('Error fetching surveys:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this survey?')) return;

    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:5000/api/surveys/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSurveys();
    } catch (error) {
      console.error('Error deleting survey:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      const url = editingSurvey
        ? `http://localhost:5000/api/surveys/${editingSurvey._id}`
        : 'http://localhost:5000/api/surveys';

      await fetch(url, {
        method: editingSurvey ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      setShowModal(false);
      setEditingSurvey(null);
      setFormData({
        title: '',
        description: '',
        status: 'draft',
        questions: [],
      });
      fetchSurveys();
    } catch (error) {
      console.error('Error saving survey:', error);
    }
  };

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, { type: 'text', question: '', options: [], required: false }],
    });
  };

  const removeQuestion = (index: number) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter((_, i) => i !== index),
    });
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const newQuestions = [...formData.questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleAddNew = () => {
    setEditingSurvey(null);
    setFormData({
      title: '',
      description: '',
      status: 'draft',
      questions: [],
    });
    setShowModal(true);
  };

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Surveys</h1>
        <button onClick={handleAddNew} className="btn btn-primary">
          Add Survey
        </button>
      </div>

      {surveys.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p>No surveys found. Click "Add Survey" to create one.</p>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Questions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey._id}>
                  <td>{survey.title}</td>
                  <td>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: survey.status === 'active' ? '#d4edda' : 
                                      survey.status === 'closed' ? '#f8d7da' : '#fff3cd',
                      color: survey.status === 'active' ? '#155724' : 
                            survey.status === 'closed' ? '#721c24' : '#856404',
                    }}>
                      {survey.status}
                    </span>
                  </td>
                  <td>{survey.questions?.length || 0}</td>
                  <td>
                    <button
                      onClick={() => {
                        setEditingSurvey(survey);
                        setFormData({
                          title: survey.title,
                          description: survey.description || '',
                          status: survey.status,
                          questions: survey.questions || [],
                        });
                        setShowModal(true);
                      }}
                      className="btn btn-secondary"
                      style={{ marginRight: '5px', padding: '5px 10px', fontSize: '12px' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(survey._id)}
                      className="btn btn-danger"
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          overflow: 'auto',
          padding: '20px',
        }}>
          <div className="card" style={{ width: '600px', maxWidth: '90vw', maxHeight: '90vh', overflow: 'auto' }}>
            <h2 style={{ marginBottom: '20px' }}>
              {editingSurvey ? 'Edit Survey' : 'Add Survey'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <label style={{ fontWeight: 'bold' }}>Questions</label>
                  <button type="button" onClick={addQuestion} className="btn btn-secondary" style={{ padding: '5px 10px' }}>
                    Add Question
                  </button>
                </div>

                {formData.questions.map((q, index) => (
                  <div key={index} style={{ 
                    border: '1px solid #ddd', 
                    padding: '15px', 
                    marginBottom: '10px', 
                    borderRadius: '4px' 
                  }}>
                    <div className="form-group">
                      <label>Question {index + 1}</label>
                      <input
                        type="text"
                        value={q.question}
                        onChange={(e) => updateQuestion(index, 'question', e.target.value)}
                        placeholder="Enter question"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Type</label>
                      <select
                        value={q.type}
                        onChange={(e) => updateQuestion(index, 'type', e.target.value)}
                      >
                        <option value="text">Text</option>
                        <option value="textarea">Textarea</option>
                        <option value="radio">Radio</option>
                        <option value="checkbox">Checkbox</option>
                        <option value="select">Select</option>
                        <option value="rating">Rating</option>
                      </select>
                    </div>

                    {(q.type === 'radio' || q.type === 'checkbox' || q.type === 'select') && (
                      <div className="form-group">
                        <label>Options (comma separated)</label>
                        <input
                          type="text"
                          value={q.options?.join(', ') || ''}
                          onChange={(e) => updateQuestion(index, 'options', e.target.value.split(',').map(s => s.trim()))}
                          placeholder="Option 1, Option 2, Option 3"
                          required
                        />
                      </div>
                    )}

                    <div className="form-group">
                      <label>
                        <input
                          type="checkbox"
                          checked={q.required}
                          onChange={(e) => updateQuestion(index, 'required', e.target.checked)}
                        />{' '}
                        Required
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeQuestion(index)}
                      className="btn btn-danger"
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingSurvey ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

