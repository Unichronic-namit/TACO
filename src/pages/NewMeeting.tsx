import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { Mic, Square, Upload, X, Play, Pause, Plus, Trash2 } from 'lucide-react';

interface SectionSubsections {
  [key: string]: { id: string; label: string }[];
}

const NewMeeting = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [participants, setParticipants] = useState<string[]>(['']);
  const [teams, setTeams] = useState<string[]>(['']);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedSubsection, setSelectedSubsection] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');

  // Audio recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Section/Subsection mappings
  const sectionSubsections: SectionSubsections = {
    'Section 1': [
      { id: 's1-01', label: 'S1-01 Voice of Customer (VOC)' },
      { id: 's1-02', label: 'S1-02 Business & Marketing Plan' },
      { id: 's1-03', label: 'S1-03 Benchmarking' },
      { id: 's1-04', label: 'S1-04 Assumptions & Constraints' },
      { id: 's1-05', label: 'S1-05 Reliability Studies' },
      { id: 's1-06', label: 'S1-06 QFD (House of Quality)' },
      { id: 's1-07', label: 'S1-07 Design Goals' },
      { id: 's1-08', label: 'S1-08 Reliability & Quality Goals' },
      { id: 's1-09', label: 'S1-09 Preliminary BOM' },
      { id: 's1-10', label: 'S1-10 Preliminary Process Flow' },
      { id: 's1-11', label: 'S1-11 Preliminary Special Characteristics' },
      { id: 's1-12', label: 'S1-12 Product Assurance Plan' },
      { id: 's1-13', label: 'S1-13 Gate 1 Review & Approvals' },
    ],
    'Section 2': [
      { id: 's2-01', label: 'S2-01 Design FMEA (DFMEA)' },
      { id: 's2-02', label: 'S2-02 Design for Manufacturing & Assembly' },
      { id: 's2-03', label: 'S2-03 Design Verification' },
      { id: 's2-04', label: 'S2-04 Design Review' },
      { id: 's2-05', label: 'S2-05 Prototype Control Plan' },
      { id: 's2-06', label: 'S2-06 Engineering Drawings (CAD Master)' },
      { id: 's2-07', label: 'S2-07 Engineering Specifications' },
      { id: 's2-08', label: 'S2-08 Material Specifications' },
      { id: 's2-09', label: 'S2-09 Change Control for Drawings' },
      { id: 's2-10', label: 'S2-10 Equipment, Tooling & Facilities' },
      { id: 's2-11', label: 'S2-11 Special Characteristics' },
      { id: 's2-12', label: 'S2-12 Gages / Testing Equipment' },
      { id: 's2-13', label: 'S2-13 Team Feasibility & Gate 2' },
    ],
    'Section 3': [
      { id: 's3-01', label: 'S3-01 Packaging Standards' },
      { id: 's3-02', label: 'S3-02 Quality System Review' },
      { id: 's3-03', label: 'S3-03 Process Flow Chart' },
      { id: 's3-04', label: 'S3-04 Floor Plan Layout' },
      { id: 's3-05', label: 'S3-05 Characteristics Matrix' },
      { id: 's3-06', label: 'S3-06 Process FMEA (PFMEA)' },
      { id: 's3-07', label: 'S3-07 Pre-Launch Control Plan' },
      { id: 's3-08', label: 'S3-08 Process Instructions' },
      { id: 's3-09', label: 'S3-09 MSA Plan' },
      { id: 's3-10', label: 'S3-10 Preliminary Process Capability' },
      { id: 's3-11', label: 'S3-11 Gateway 3 Approval' },
    ],
    'Section 4': [
      { id: 's4-01', label: 'S4-01 Significant Production Run' },
      { id: 's4-02', label: 'S4-02 MSA Results' },
      { id: 's4-03', label: 'S4-03 Process Capability Studies' },
      { id: 's4-04', label: 'S4-04 PPAP (Production Part Approval)' },
      { id: 's4-05', label: 'S4-05 Production Validation Testing' },
      { id: 's4-06', label: 'S4-06 Packaging Evaluation' },
      { id: 's4-07', label: 'S4-07 Production Control Plan' },
      { id: 's4-08', label: 'S4-08 Quality Sign-Off & Gate 4' },
    ],
    'Section 5': [
      { id: 's5-01', label: 'S5-01 Reduced Variation' },
      { id: 's5-02', label: 'S5-02 Improved Customer Satisfaction' },
      { id: 's5-03', label: 'S5-03 Improved Delivery Performance' },
      { id: 's5-04', label: 'S5-04 Lessons Learned' },
    ],
  };

  const availableSections = Object.keys(sectionSubsections);
  const availableSubsections = selectedSection ? sectionSubsections[selectedSection] : [];

  // Audio recording functions
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(audioBlob);
        setAudioUrl(URL.createObjectURL(audioBlob));

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Unable to access microphone. Please check permissions.');
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const deleteRecording = () => {
    setAudioBlob(null);
    setAudioUrl('');
    setRecordingTime(0);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('audio/')) {
        setUploadedFile(file);
        setAudioUrl(URL.createObjectURL(file));
      } else {
        alert('Please upload an audio file (.mp3, .wav, .m4a, etc.)');
      }
    }
  };

  const deleteUploadedFile = () => {
    setUploadedFile(null);
    setAudioUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addParticipant = () => {
    setParticipants([...participants, '']);
  };

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const updateParticipant = (index: number, value: string) => {
    const updated = [...participants];
    updated[index] = value;
    setParticipants(updated);
  };

  const addTeam = () => {
    setTeams([...teams, '']);
  };

  const removeTeam = (index: number) => {
    setTeams(teams.filter((_, i) => i !== index));
  };

  const updateTeam = (index: number, value: string) => {
    const updated = [...teams];
    updated[index] = value;
    setTeams(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      alert('Please enter a meeting title');
      return;
    }
    if (!client.trim()) {
      alert('Please enter a client name');
      return;
    }
    if (!selectedSection) {
      alert('Please select an APQP section');
      return;
    }
    if (!selectedSubsection) {
      alert('Please select a subsection');
      return;
    }
    if (!meetingDate) {
      alert('Please select a meeting date');
      return;
    }
    if (!audioBlob && !uploadedFile) {
      alert('Please record or upload audio for the meeting');
      return;
    }

    // Here you would typically send the data to your backend
    console.log({
      title,
      client,
      participants: participants.filter(p => p.trim()),
      teams: teams.filter(t => t.trim()),
      section: selectedSection,
      subsection: selectedSubsection,
      date: meetingDate,
      time: meetingTime,
      audio: audioBlob || uploadedFile,
    });

    alert('Meeting created successfully!');
    navigate('/meetings');
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="New Meeting"
        description="Record client discussion and link to APQP section"
      />

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <Card title="Meeting Information">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meeting Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Initial VOC Discussion with Tesla"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client Name *
                </label>
                <input
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="e.g., Tesla"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Meeting Date *
                  </label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Meeting Time
                  </label>
                  <input
                    type="time"
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Participants */}
          <Card title="Participants">
            <div className="space-y-3">
              {participants.map((participant, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={participant}
                    onChange={(e) => updateParticipant(index, e.target.value)}
                    placeholder="Participant name"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {participants.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => removeParticipant(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addParticipant}>
                <Plus className="w-4 h-4" />
                Add Participant
              </Button>
            </div>
          </Card>

          {/* Teams */}
          <Card title="Teams Involved">
            <div className="space-y-3">
              {teams.map((team, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={team}
                    onChange={(e) => updateTeam(index, e.target.value)}
                    placeholder="Team name (e.g., Engineering, Quality)"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {teams.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => removeTeam(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addTeam}>
                <Plus className="w-4 h-4" />
                Add Team
              </Button>
            </div>
          </Card>

          {/* APQP Section Linking */}
          <Card title="Link to APQP Section">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  APQP Section *
                </label>
                <select
                  value={selectedSection}
                  onChange={(e) => {
                    setSelectedSection(e.target.value);
                    setSelectedSubsection('');
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a section...</option>
                  {availableSections.map((section) => (
                    <option key={section} value={section}>
                      {section}
                    </option>
                  ))}
                </select>
              </div>

              {selectedSection && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subsection *
                  </label>
                  <select
                    value={selectedSubsection}
                    onChange={(e) => setSelectedSubsection(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select a subsection...</option>
                    {availableSubsections.map((subsection) => (
                      <option key={subsection.id} value={subsection.label}>
                        {subsection.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </Card>

          {/* Audio Recording */}
          <Card title="Audio Recording *">
            <div className="space-y-4">
              {/* Recording Controls */}
              {!audioBlob && !uploadedFile && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {!isRecording ? (
                      <Button type="button" onClick={startRecording}>
                        <Mic className="w-4 h-4" />
                        Start Recording
                      </Button>
                    ) : (
                      <>
                        {!isPaused ? (
                          <Button type="button" variant="outline" onClick={pauseRecording}>
                            <Pause className="w-4 h-4" />
                            Pause
                          </Button>
                        ) : (
                          <Button type="button" onClick={resumeRecording}>
                            <Play className="w-4 h-4" />
                            Resume
                          </Button>
                        )}
                        <Button type="button" variant="outline" onClick={stopRecording}>
                          <Square className="w-4 h-4" />
                          Stop
                        </Button>
                      </>
                    )}

                    {isRecording && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="font-mono text-lg">{formatTime(recordingTime)}</span>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">OR</span>
                    </div>
                  </div>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="audio/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="audio-upload"
                    />
                    <label htmlFor="audio-upload">
                      <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                        <Upload className="w-4 h-4" />
                        Upload Audio File
                      </Button>
                    </label>
                    <p className="text-xs text-gray-500 mt-2">
                      Supported formats: MP3, WAV, M4A, WebM
                    </p>
                  </div>
                </div>
              )}

              {/* Audio Preview */}
              {(audioBlob || uploadedFile) && audioUrl && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Mic className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">
                        {uploadedFile ? uploadedFile.name : 'Recorded Audio'}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={audioBlob ? deleteRecording : deleteUploadedFile}
                    >
                      <X className="w-4 h-4" />
                      Remove
                    </Button>
                  </div>
                  <audio controls className="w-full">
                    <source src={audioUrl} type={audioBlob ? 'audio/webm' : uploadedFile?.type} />
                    Your browser does not support the audio element.
                  </audio>
                  {recordingTime > 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                      Duration: {formatTime(recordingTime)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* Submit Buttons */}
          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/meetings')}
            >
              Cancel
            </Button>
            <Button type="submit">
              Create Meeting
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewMeeting;
