import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, ClipboardList, BookOpen, Search, Bell, User, 
  ArrowRight, Download, FileText, Calendar, Phone, Mail, Award, 
  MapPin, CheckCircle, AlertTriangle, Settings, HelpCircle, LogOut, 
  Plus, Check, ChevronDown, Filter, Send, ThumbsUp, Activity, Wrench, Lightbulb, ShieldCheck
} from 'lucide-react';

// Mock Initial Data
const initialNotices = [
  {
    id: 1,
    category: 'GRAM SABHA NOTICE',
    title: 'Upcoming Monthly Village Planning Meeting',
    content: 'All residents are invited to discuss the new irrigation project proposed for the North sector. Attendance of ward members is mandatory.',
    date: 'Oct 24, 2025',
    type: 'notice'
  },
  {
    id: 2,
    category: 'GOVERNMENT ORDER',
    title: 'New Sanitation Subsidy Guidelines 2024',
    content: 'Official directive from the Ministry of Rural Development regarding the updated criteria for toilet construction subsidies under SBM-G.',
    date: 'Oct 20, 2025',
    type: 'order'
  },
  {
    id: 3,
    category: 'ANNOUNCEMENT',
    title: 'Health Camp: Vaccination Drive for Children',
    content: 'Primary Health Center Pipariya will host a free vaccination drive this Saturday from 10 AM to 4 PM. Please bring Aadhar cards.',
    date: 'Oct 16, 2025',
    type: 'announcement'
  }
];

const initialActivities = [
  {
    id: 1,
    complaintId: '#CMP-2025-0881',
    title: 'Complaint #102: Assigned to Officer',
    desc: 'The Junior Engineer has been assigned to inspect the leakage on Main Road. Expected resolution in 2 days.',
    time: 'Today, 10:45 AM',
    status: 'blue',
    feedback: 'Scheduled for excavation on Monday morning.'
  },
  {
    id: 2,
    complaintId: '#CMP-2025-0895',
    title: 'Complaint #098: Document Review',
    desc: "Your request for property tax clarification is being reviewed by the Sarpanch's office.",
    time: 'Yesterday, 04:20 PM',
    status: 'orange',
    feedback: 'Awaiting signature from block development officer.'
  },
  {
    id: 3,
    complaintId: '#CMP-2025-0902',
    title: 'Complaint #091: Resolved',
    desc: 'Streetlight repairs at North Sector have been completed. Thank you for your patience.',
    time: 'Oct 18, 2025',
    status: 'green',
    feedback: 'Replacement of LED bulb and automatic relay switch successfully verified.'
  }
];

const initialComplaints = [
  {
    id: '#CMP-2025-0881',
    title: 'Water Pipe Leakage - Ward 4',
    category: 'Water',
    priority: 'HIGH',
    assigned: 'Ramesh Kumar',
    status: 'UNDER REVIEW',
    department: 'Water Works',
    mobile: '9876543210',
    district: 'Lakhisarai',
    village: 'Pipariya',
    feedback: 'Scheduled for excavation on Monday morning.'
  },
  {
    id: '#CMP-2025-0895',
    title: 'Street Light Not Working',
    category: 'Electricity',
    priority: 'LOW',
    assigned: 'Unassigned',
    status: 'PENDING',
    department: 'Electricity Board',
    mobile: '9123456789',
    district: 'Lakhisarai',
    village: 'Pipariya',
    feedback: 'Awaiting dispatch assignment.'
  },
  {
    id: '#CMP-2025-0902',
    title: 'Blocked Drainage System',
    category: 'Waste',
    priority: 'HIGH',
    assigned: 'Sunita Singh',
    status: 'RESOLVED',
    department: 'Sanitation & Waste',
    mobile: '9345678901',
    district: 'Lakhisarai',
    village: 'Pipariya',
    feedback: 'Replacement of LED bulb and automatic relay switch successfully verified.'
  }
];

const initialIdeas = [
  { id: 1, title: 'Community Health Center Extension', desc: 'Adding maternity and emergency ward.', votes: 142 },
  { id: 2, title: 'Public Park with Jogging Track', desc: 'Redevelopment of the central pond area.', votes: 89 },
  { id: 3, title: 'Rooftop Solar for Govt. Offices', desc: 'Ensuring 24/7 power for panchayat services.', votes: 76 }
];

const initialAssets = [
  { id: 1, name: 'Handpump HP-12', location: 'South Sector, Ward 3', status: 'WORKING', lastChecked: 'Oct 10, 2025', custodian: 'Ramesh Singh' },
  { id: 2, name: 'Street Light Zone 4', location: 'Main Market Road', status: 'ISSUE REPORTED', lastChecked: 'Oct 18, 2025', custodian: 'Vikram Singh' },
  { id: 3, name: 'Transformer T-01', location: 'North Substation', status: 'WORKING', lastChecked: 'Sep 24, 2025', custodian: 'Panchayat Office' },
  { id: 4, name: 'Health Center Solar', location: 'PHC Building', status: 'UNDER REVIEW', lastChecked: 'Oct 15, 2025', custodian: 'Dr. Kavita Rao' }
];

export default function App() {
  // Navigation & Role State
  // Roles: 'public', 'citizen', 'admin'
  const [role, setRole] = useState('public');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  
  // App Data States
  const [notices, setNotices] = useState(initialNotices);
  const [activities, setActivities] = useState(initialActivities);
  const [complaints, setComplaints] = useState(initialComplaints);
  const [ideas, setIdeas] = useState(initialIdeas);
  const [assets, setAssets] = useState(initialAssets);
  const [upvotedIdeas, setUpvotedIdeas] = useState([]);
  
  // Notice filter
  const [noticeFilter, setNoticeFilter] = useState('all');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Complaint tracking state
  const [citizenActiveSubtab, setCitizenActiveSubtab] = useState('register'); // 'register' or 'track'
  const [trackIdInput, setTrackIdInput] = useState('');
  const [trackedComplaint, setTrackedComplaint] = useState(null);

  // Form States
  const [showGrievanceModal, setShowGrievanceModal] = useState(false);
  
  // Advanced Complaint Form State
  const [newGrievance, setNewGrievance] = useState({
    title: '',
    category: 'Water',
    department: 'Water Works',
    priority: 'MEDIUM',
    desc: '',
    mobile: '',
    otp: '',
    district: 'Lakhisarai',
    village: 'Pipariya'
  });
  
  // Mock OTP verification states
  const [sentOtp, setSentOtp] = useState(null);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [showOtpField, setShowOtpField] = useState(false);

  const [newIdeaText, setNewIdeaText] = useState('');
  
  // Notification Toast
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Switch role and update tab accordingly
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setShowRoleMenu(false);
    if (newRole === 'citizen') {
      setActiveTab('Grievances');
      setCitizenActiveSubtab('register');
    } else if (newRole === 'admin') {
      setActiveTab('Dashboard');
    } else {
      setActiveTab('Dashboard');
    }
  };

  // Trigger Send OTP Mock
  const handleSendOtp = () => {
    if (!newGrievance.mobile || newGrievance.mobile.length < 10) {
      triggerToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    const mockOtpValue = Math.floor(1000 + Math.random() * 9000).toString();
    setSentOtp(mockOtpValue);
    setShowOtpField(true);
    triggerToast(`OTP Sent! (Mock Code: ${mockOtpValue})`);
  };

  // Verify OTP Mock
  const handleVerifyOtp = () => {
    if (newGrievance.otp === sentOtp) {
      setIsOtpVerified(true);
      triggerToast('Mobile verified successfully!');
    } else {
      triggerToast('Invalid OTP code. Please try again.');
    }
  };

  // Add Grievance
  const handleGrievanceSubmit = (e) => {
    e.preventDefault();
    if (!newGrievance.title.trim()) return;
    if (!isOtpVerified) {
      triggerToast('Please verify your mobile number with OTP first.');
      return;
    }

    const newId = `#CMP-2025-0${Math.floor(100 + Math.random() * 900)}`;
    const complaintItem = {
      id: newId,
      title: newGrievance.title,
      category: newGrievance.category,
      department: newGrievance.department,
      priority: newGrievance.priority,
      assigned: 'Unassigned',
      status: 'PENDING',
      mobile: newGrievance.mobile,
      district: newGrievance.district,
      village: newGrievance.village,
      feedback: 'Awaiting investigation and officer dispatch.'
    };

    const activityItem = {
      id: Date.now(),
      complaintId: newId,
      title: `Complaint Filed: ${newGrievance.title}`,
      desc: `Registered under ${newGrievance.department} for ${newGrievance.village}, ${newGrievance.district}.`,
      time: 'Just Now',
      status: 'orange',
      feedback: 'Awaiting investigation and officer dispatch.'
    };

    setComplaints([complaintItem, ...complaints]);
    setActivities([activityItem, ...activities]);
    setShowGrievanceModal(false);
    
    // Reset Form
    setNewGrievance({
      title: '',
      category: 'Water',
      department: 'Water Works',
      priority: 'MEDIUM',
      desc: '',
      mobile: '',
      otp: '',
      district: 'Lakhisarai',
      village: 'Pipariya'
    });
    setSentOtp(null);
    setIsOtpVerified(false);
    setShowOtpField(false);
    
    triggerToast(`Grievance ${newId} registered successfully!`);
  };

  // Track complaint lookup
  const handleTrackComplaint = (e) => {
    e.preventDefault();
    const found = complaints.find(c => c.id.toLowerCase() === trackIdInput.toLowerCase().trim());
    if (found) {
      setTrackedComplaint(found);
      triggerToast('Complaint details loaded!');
    } else {
      setTrackedComplaint(null);
      triggerToast('Complaint ID not found.');
    }
  };

  // Upvote Idea
  const handleUpvote = (id) => {
    if (upvotedIdeas.includes(id)) {
      setUpvotedIdeas(upvotedIdeas.filter(ideaId => ideaId !== id));
      setIdeas(ideas.map(idea => idea.id === id ? { ...idea, votes: idea.votes - 1 } : idea));
    } else {
      setUpvotedIdeas([...upvotedIdeas, id]);
      setIdeas(ideas.map(idea => idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea));
      triggerToast('Idea upvoted!');
    }
  };

  // Submit Project Idea
  const handleIdeaSubmit = (e) => {
    e.preventDefault();
    if (!newIdeaText.trim()) return;
    
    const newIdea = {
      id: Date.now(),
      title: newIdeaText,
      desc: 'Submitted by citizen. Under preliminary feasibility study.',
      votes: 1
    };
    
    setIdeas([...ideas, newIdea]);
    setUpvotedIdeas([...upvotedIdeas, newIdea.id]);
    setNewIdeaText('');
    triggerToast('Development project idea suggested!');
  };

  // Assign Officer (Admin action)
  const handleAssignOfficer = (complaintId, officer) => {
    setComplaints(complaints.map(c => {
      if (c.id === complaintId) {
        return { 
          ...c, 
          assigned: officer, 
          status: officer === 'Unassigned' ? 'PENDING' : 'UNDER REVIEW',
          feedback: officer === 'Unassigned' ? 'Awaiting dispatch assignment.' : `Assigned to officer ${officer} for field review.`
        };
      }
      return c;
    }));
    triggerToast(`Officer ${officer} assigned successfully!`);
  };

  // Export report
  const triggerExport = (reportType) => {
    triggerToast(`Exporting ${reportType} as PDF...`);
  };

  return (
    <div className="app-wrapper">
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#0f294a',
          color: 'white',
          padding: '0.75rem 1.5rem',
          borderRadius: '8px',
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
          zIndex: 1100,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'fadeIn 0.2s ease'
        }}>
          <CheckCircle size={18} className="text-accent-green" />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <nav className="navbar">
        <div className="logo-container">
          <Building2 size={28} className="color-primary" style={{ color: '#0f294a' }} />
          <span className="logo-text">Gram Sevak</span>
        </div>

        {/* Dynamic header links based on role */}
        {role === 'public' && (
          <ul className="nav-links">
            <li className={`nav-link ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>Dashboard</li>
            <li className="nav-link" onClick={() => {
              const element = document.getElementById("asset-management-section");
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              } else {
                setActiveTab('Dashboard');
                setTimeout(() => {
                  document.getElementById("asset-management-section")?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}>Assets</li>
            <li className={`nav-link ${activeTab === 'Grievances' ? 'active' : ''}`} onClick={() => setActiveTab('Grievances')}>Grievances</li>
            <li className={`nav-link ${activeTab === 'Projects' ? 'active' : ''}`} onClick={() => setActiveTab('Projects')}>Projects</li>
            <li className={`nav-link ${activeTab === 'Directory' ? 'active' : ''}`} onClick={() => setActiveTab('Directory')}>Directory</li>
          </ul>
        )}

        {role === 'citizen' && (
          <ul className="nav-links">
            <li className={`nav-link ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>Public Dashboard</li>
            <li className={`nav-link ${activeTab === 'Grievances' ? 'active' : ''}`} onClick={() => setActiveTab('Grievances')}>Citizen Panel</li>
            <li className={`nav-link ${activeTab === 'Projects' ? 'active' : ''}`} onClick={() => setActiveTab('Projects')}>Work Tracker</li>
          </ul>
        )}

        {role === 'admin' && (
          <ul className="nav-links">
            <li className={`nav-link ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>Admin Oversight</li>
            <li className={`nav-link ${activeTab === 'Projects' ? 'active' : ''}`} onClick={() => setActiveTab('Projects')}>Projects Audit</li>
            <li className={`nav-link ${activeTab === 'Grievances' ? 'active' : ''}`} onClick={() => setActiveTab('Grievances')}>All Grievances</li>
          </ul>
        )}

        <div className="nav-actions">
          <div className="search-container">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search services..." 
              className="search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button style={{ 
            background: 'none', 
            border: 'none', 
            color: '#475569', 
            cursor: 'pointer',
            padding: '4px',
            position: 'relative'
          }} onClick={() => triggerToast("No new notifications")}>
            <Bell size={20} />
            <span style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '8px',
              height: '8px',
              backgroundColor: '#ef4444',
              borderRadius: '50%'
            }}></span>
          </button>

          {/* Role switcher dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn btn-outline-dark" 
              style={{ padding: '0.4rem 0.8rem', borderRadius: '20px', gap: '0.25rem' }}
              onClick={() => setShowRoleMenu(!showRoleMenu)}
            >
              <User size={16} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'capitalize' }}>{role}</span>
              <ChevronDown size={14} />
            </button>

            {showRoleMenu && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '180px',
                backgroundColor: 'white',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-lg)',
                padding: '0.5rem 0',
                zIndex: 200
              }}>
                <div style={{ padding: '0.25rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>SWITCH PROFILE</div>
                <div className="sidebar-item" onClick={() => handleRoleChange('public')} style={{ borderRadius: 0, padding: '0.5rem 1rem' }}>Public Viewer</div>
                <div className="sidebar-item" onClick={() => handleRoleChange('citizen')} style={{ borderRadius: 0, padding: '0.5rem 1rem' }}>Citizen Portal (Rajesh)</div>
                <div className="sidebar-item" onClick={() => handleRoleChange('admin')} style={{ borderRadius: 0, padding: '0.5rem 1rem' }}>Admin Dashboard</div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* RENDER VIEW: Public Dashboard */}
      {role === 'public' && activeTab === 'Dashboard' && (
        <div className="animate-fade-in">
          <div className="hero-banner">
            <span className="official-tag">Official Transparency Portal</span>
            <h1 className="hero-title">Gram Panchayat: Pipariya</h1>
            <p className="hero-subtitle">Serving the citizens with integrity. Access real-time data on village development, public grievances, and upcoming government initiatives.</p>
            <button className="btn btn-primary" onClick={() => handleRoleChange('citizen')}>
              Login to Citizen Portal <ArrowRight size={16} />
            </button>
          </div>

          <div className="container">
            {/* Quick Stats Grid */}
            <div className="grid-cols-3" style={{ marginTop: '-4.5rem', marginBottom: '3rem' }}>
              <div className="card card-accent-blue">
                <div className="stat-card-content">
                  <div className="icon-wrapper-large bg-blue-soft"><Users size={24} /></div>
                  <div>
                    <div className="stat-label">Total Population</div>
                    <div className="stat-val">4,280</div>
                  </div>
                </div>
              </div>

              <div className="card card-accent-green">
                <div className="stat-card-content">
                  <div className="icon-wrapper-large bg-green-soft"><Building2 size={24} /></div>
                  <div>
                    <div className="stat-label">Total Village Assets</div>
                    <div className="stat-val">{assets.length}</div>
                  </div>
                </div>
              </div>

              <div className="card card-accent-orange">
                <div className="stat-card-content">
                  <div className="icon-wrapper-large bg-orange-soft"><ClipboardList size={24} /></div>
                  <div>
                    <div className="stat-label">Active Projects</div>
                    <div className="stat-val">18</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FRONT PAGE ASSET MANAGEMENT DIV (As Requested) */}
            <div id="asset-management-section" className="card" style={{ marginBottom: '3rem', borderTop: '4px solid var(--accent-green)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem' }}>Village Asset Management</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Live verification ledger of government property and utilities operating in Pipariya.</p>
                </div>
                <span className="official-tag" style={{ margin: 0, backgroundColor: 'var(--accent-green-light)', color: 'var(--accent-green)' }}>
                  Ledger Updated Live
                </span>
              </div>

              <div className="grid-cols-2" style={{ gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
                {assets.map(asset => (
                  <div key={asset.id} className="notice-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <h4 style={{ color: 'var(--primary)' }}>{asset.name}</h4>
                        <span className={`status-badge ${asset.status === 'WORKING' ? 'working' : asset.status === 'ISSUE REPORTED' ? 'issue' : 'review'}`}>
                          {asset.status}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}><MapPin size={12} style={{ display: 'inline', marginRight: '4px' }} /> {asset.location}</p>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.75rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Custodian: <b>{asset.custodian}</b></span>
                      <span>Checked: {asset.lastChecked}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard main block */}
            <div className="grid-cols-2">
              {/* Grievances overview card */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                  <h3>Complaint Overview</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600, cursor: 'pointer' }} onClick={() => handleRoleChange('admin')}>View Analytics</span>
                </div>
                
                <div className="radial-chart-container">
                  <svg className="radial-chart-svg" width="160" height="160">
                    <circle className="radial-chart-bg" cx="80" cy="80" r="65" />
                    <circle className="radial-chart-fill" cx="80" cy="80" r="65" strokeDasharray="408.4" strokeDashoffset="102.1" />
                  </svg>
                  <div className="radial-chart-text">
                    <div className="radial-chart-pct">75%</div>
                    <div className="radial-chart-label">Resolved</div>
                  </div>

                  <div className="complaint-stats-row">
                    <div className="complaint-stat-box">
                      <div className="complaint-stat-box-title">Total Filed</div>
                      <div className="complaint-stat-box-val">342</div>
                    </div>
                    <div className="complaint-stat-box">
                      <div className="complaint-stat-box-title">Pending</div>
                      <div className="complaint-stat-box-val" style={{ color: 'var(--accent-red)' }}>86</div>
                    </div>
                  </div>
                </div>

                <button className="btn btn-dark btn-full" onClick={() => { handleRoleChange('citizen'); setShowGrievanceModal(true); }}>
                  <Plus size={16} /> File a New Grievance
                </button>
              </div>

              {/* Public Notice Board */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', alignItems: 'center' }}>
                  <h3>Public Notice Board</h3>
                  <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-primary)', padding: '3px', borderRadius: '8px' }}>
                    <button 
                      style={{ fontSize: '0.75rem', border: 'none', background: noticeFilter === 'all' ? 'white' : 'transparent', padding: '4px 10px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => setNoticeFilter('all')}
                    >All</button>
                    <button 
                      style={{ fontSize: '0.75rem', border: 'none', background: noticeFilter === 'notice' ? 'white' : 'transparent', padding: '4px 10px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => setNoticeFilter('notice')}
                    >Notices</button>
                    <button 
                      style={{ fontSize: '0.75rem', border: 'none', background: noticeFilter === 'order' ? 'white' : 'transparent', padding: '4px 10px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => setNoticeFilter('order')}
                    >Orders</button>
                  </div>
                </div>

                <div className="notice-list">
                  {notices
                    .filter(n => noticeFilter === 'all' || (noticeFilter === 'notice' && n.type === 'notice') || (noticeFilter === 'order' && n.type === 'order'))
                    .map(notice => (
                      <div className="notice-card" key={notice.id}>
                        <div className="notice-header">
                          <span className={`tag ${notice.type === 'notice' ? 'tag-notice' : notice.type === 'order' ? 'tag-order' : 'tag-announcement'}`}>
                            {notice.category}
                          </span>
                          <span className="notice-date">{notice.date}</span>
                        </div>
                        <h4 className="notice-title">{notice.title}</h4>
                        <p className="notice-body">{notice.content}</p>
                        
                        {notice.type === 'notice' && (
                          <span className="notice-link" onClick={() => triggerToast(`Viewing details for notice: ${notice.title}`)}>
                            Read Full Notice <ArrowRight size={12} />
                          </span>
                        )}
                        {notice.type === 'order' && (
                          <span className="notice-link" onClick={() => triggerToast(`Downloading ${notice.title} PDF...`)}>
                            Download PDF <Download size={12} />
                          </span>
                        )}
                        {notice.type === 'announcement' && (
                          <span className="notice-link" onClick={() => triggerToast(`Viewing venue details for announcement: ${notice.title}`)}>
                            View Details <HelpCircle size={12} />
                          </span>
                        )}
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>

            {/* Leadership Section */}
            <div style={{ marginTop: '4rem', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Village Leadership</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Meet the team dedicated to Pipariya's growth and prosperity.</p>
              
              <div className="leadership-grid">
                <div className="leader-card">
                  <div className="leader-image-container">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" alt="Shri Rameshwar Singh" className="leader-image" />
                    <div className="leader-badge"><Award size={14} /></div>
                  </div>
                  <h4 className="leader-name">Shri Rameshwar Singh</h4>
                  <div className="leader-role">Sarpanch</div>
                  <p className="leader-bio">Committed to making Pipariya a model digital village with 100% literacy and sustainable infrastructure.</p>
                  <div className="leader-contacts">
                    <button className="leader-contact-btn" onClick={() => triggerToast("Dialing Sarpanch office...")}><Phone size={16} /></button>
                    <button className="leader-contact-btn" onClick={() => triggerToast("Opening email composer to Sarpanch...")}><Mail size={16} /></button>
                  </div>
                </div>

                <div className="leader-card">
                  <div className="leader-image-container">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80" alt="Smt. Sunita Verma" className="leader-image" />
                    <div className="leader-badge"><ClipboardList size={14} /></div>
                  </div>
                  <h4 className="leader-name">Smt. Sunita Verma</h4>
                  <div className="leader-role" style={{ color: 'var(--accent-green)' }}>Gram Panchayat Secretary</div>
                  <p className="leader-bio">Managing the administrative execution of village projects and ensuring transparent fund utilization.</p>
                  <div className="leader-contacts">
                    <button className="leader-contact-btn" onClick={() => triggerToast("Dialing Secretary office...")}><Phone size={16} /></button>
                    <button className="leader-contact-btn" onClick={() => triggerToast("Opening email composer to Secretary...")}><Mail size={16} /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: Citizen Portal / Grievances Tab */}
      {role === 'citizen' && (
        <div className="layout-with-sidebar animate-fade-in">
          <aside className="sidebar">
            <div>
              <div className="sidebar-profile">
                <div className="avatar-badge">RK</div>
                <div>
                  <div className="profile-info-name">Rajesh Kumar</div>
                  <div className="profile-info-id">Citizen ID: 4421</div>
                </div>
              </div>
              <ul className="sidebar-menu">
                <li className={`sidebar-item ${activeTab === 'Grievances' ? 'active' : ''}`} onClick={() => setActiveTab('Grievances')}>
                  <ClipboardList size={18} /> Grievances Portal
                </li>
                <li className={`sidebar-item ${activeTab === 'Projects' ? 'active' : ''}`} onClick={() => setActiveTab('Projects')}>
                  <Wrench size={18} /> Projects Tracker
                </li>
                <li className={`sidebar-item ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>
                  <BookOpen size={18} /> Public Dashboard
                </li>
              </ul>
            </div>
            
            <div className="sidebar-footer">
              <div className="sidebar-item" onClick={() => triggerToast("Opening Help Desk support...")}><HelpCircle size={18} /> Support</div>
              <div className="sidebar-item" onClick={() => handleRoleChange('public')}><LogOut size={18} /> Logout</div>
            </div>
          </aside>

          <main className="main-content">
            {activeTab === 'Grievances' && (
              <div>
                <div className="panel-title-container">
                  <div>
                    <h2 className="panel-title">Grievances Resolution Workspace</h2>
                    <p className="panel-subtitle">File complaints, coordinate with department cells, and track resolutions.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className={`btn ${citizenActiveSubtab === 'register' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setCitizenActiveSubtab('register')}>
                      Register New Complaint
                    </button>
                    <button className={`btn ${citizenActiveSubtab === 'track' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setCitizenActiveSubtab('track')}>
                      Track Feedback
                    </button>
                  </div>
                </div>

                {citizenActiveSubtab === 'register' && (
                  <div>
                    <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
                      <div className="category-card" onClick={() => { 
                        setNewGrievance({ ...newGrievance, category: 'Water', department: 'Water Works' }); 
                        setShowGrievanceModal(true); 
                      }}>
                        <div className="category-icon-wrapper"><Wrench size={18} /></div>
                        <span className="category-title">Water Works</span>
                      </div>
                      <div className="category-card" onClick={() => { 
                        setNewGrievance({ ...newGrievance, category: 'Roads', department: 'Roads & Highways' }); 
                        setShowGrievanceModal(true); 
                      }}>
                        <div className="category-icon-wrapper" style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}><MapPin size={18} /></div>
                        <span className="category-title">Roads & Highways</span>
                      </div>
                      <div className="category-card" onClick={() => { 
                        setNewGrievance({ ...newGrievance, category: 'Electricity', department: 'Electricity Board' }); 
                        setShowGrievanceModal(true); 
                      }}>
                        <div className="category-icon-wrapper" style={{ backgroundColor: '#fffbeb', color: '#d97706' }}><Lightbulb size={18} /></div>
                        <span className="category-title">Electricity Board</span>
                      </div>
                    </div>

                    <div className="grid-cols-2">
                      <div className="card">
                        <h3>Recent Activity Logs</h3>
                        <div className="activity-list" style={{ marginTop: '1.25rem' }}>
                          {activities.map(act => (
                            <div className="activity-item" key={act.id}>
                              <div className={`activity-dot ${act.status}`}></div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <h4 className="activity-title">{act.title}</h4>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{act.complaintId}</span>
                              </div>
                              <p className="activity-desc">{act.desc}</p>
                              <div className="activity-time">{act.time}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="card">
                        <h3>Action Quick Desk</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.25rem' }}>
                          <button className="btn btn-primary btn-full" onClick={() => setShowGrievanceModal(true)}>
                            <Plus size={16} /> File Official Complaint Form
                          </button>
                          
                          <div className="notice-card bg-orange-soft" style={{ border: '1px solid #fed7aa' }}>
                            <h4 style={{ color: 'var(--accent-orange)' }}>Verification Notice</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                              All complaints submitted are audited by the District Panchayat Cell. A valid mobile verified by OTP is required for transparency.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TRACK COMPLAINT FEEDBACK TAB */}
                {citizenActiveSubtab === 'track' && (
                  <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>Track Complaint Status & Feedback</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      Enter your generated Complaint ID (e.g. <b>#CMP-2025-0881</b>) to look up department routing and officer notes.
                    </p>

                    <form onSubmit={handleTrackComplaint} style={{ display: 'flex', gap: '0.75rem', maxWidth: '500px', marginBottom: '2rem' }}>
                      <input 
                        type="text" 
                        placeholder="Enter Complaint ID (#CMP-YYYY-XXXX)" 
                        className="idea-text-input"
                        value={trackIdInput}
                        onChange={(e) => setTrackIdInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn btn-dark">
                        Track Grievance
                      </button>
                    </form>

                    {trackedComplaint ? (
                      <div className="notice-card animate-fade-in" style={{ borderLeft: '4px solid var(--primary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                          <div>
                            <span className="official-tag" style={{ marginBottom: '0.5rem' }}>{trackedComplaint.department}</span>
                            <h4 style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>{trackedComplaint.title}</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {trackedComplaint.id} | Area: {trackedComplaint.village}, {trackedComplaint.district}</p>
                          </div>
                          <div>
                            <span className={`status-badge ${trackedComplaint.status === 'RESOLVED' ? 'resolved' : trackedComplaint.status === 'UNDER REVIEW' ? 'review' : 'pending'}`}>
                              {trackedComplaint.status}
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem' }}>
                          <div>
                            <h5 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Assigned Officer</h5>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{trackedComplaint.assigned}</p>
                          </div>
                          <div>
                            <h5 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Citizen Mobile (Verified)</h5>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>+91 {trackedComplaint.mobile}</p>
                          </div>
                        </div>

                        <div style={{ marginTop: '1.5rem', backgroundColor: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--accent-green)' }}>
                          <h5 style={{ fontSize: '0.85rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <ShieldCheck size={16} className="text-accent-green" /> Official Department Feedback
                          </h5>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem', fontStyle: 'italic' }}>
                            "{trackedComplaint.feedback}"
                          </p>
                        </div>
                      </div>
                    ) : (
                      trackIdInput && (
                        <div style={{ textAlign: 'center', padding: '2rem', border: '1px dashed var(--border-color)', borderRadius: '8px', color: 'var(--text-muted)' }}>
                          No active complaint found. Enter a valid registered ID to display timeline logs.
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Projects' && (
              <ProjectsTracker 
                ideas={ideas} 
                handleUpvote={handleUpvote} 
                upvotedIdeas={upvotedIdeas} 
                handleIdeaSubmit={handleIdeaSubmit} 
                newIdeaText={newIdeaText}
                setNewIdeaText={setNewIdeaText}
                triggerToast={triggerToast}
              />
            )}

            {activeTab === 'Dashboard' && (
              <div className="card">
                <h3>Village Public Dashboard Portal</h3>
                <p style={{ margin: '1rem 0' }}>You are viewing the public informational dashboard. You can navigate back to your workspace using the sidebar menu.</p>
                <button className="btn btn-primary" onClick={() => setActiveTab('Grievances')}>Return to Citizen Workspace</button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* RENDER VIEW: Admin Panel */}
      {role === 'admin' && (
        <div className="layout-with-sidebar animate-fade-in">
          <aside className="sidebar">
            <div>
              <div className="sidebar-profile">
                <div className="avatar-badge" style={{ backgroundColor: '#0f294a' }}>AD</div>
                <div>
                  <div className="profile-info-name">Admin Portal</div>
                  <div className="profile-info-id">Pipariya Panchayat Office</div>
                </div>
              </div>
              <ul className="sidebar-menu">
                <li className={`sidebar-item ${activeTab === 'Dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('Dashboard')}>
                  <Activity size={18} /> Analytics & Oversight
                </li>
                <li className={`sidebar-item ${activeTab === 'Projects' ? 'active' : ''}`} onClick={() => setActiveTab('Projects')}>
                  <Wrench size={18} /> Development Audit
                </li>
                <li className={`sidebar-item ${activeTab === 'Grievances' ? 'active' : ''}`} onClick={() => setActiveTab('Grievances')}>
                  <ClipboardList size={18} /> Citizen Grievances
                </li>
              </ul>
            </div>
            
            <div className="sidebar-footer">
              <div className="sidebar-item" onClick={() => triggerToast("Opening System Settings...")}><Settings size={18} /> Settings</div>
              <div className="sidebar-item" onClick={() => handleRoleChange('public')}><LogOut size={18} /> Logout</div>
            </div>
          </aside>

          <main className="main-content">
            {activeTab === 'Dashboard' && (
              <div>
                <div className="panel-title-container">
                  <div>
                    <h2 className="panel-title">Analytics & Oversight</h2>
                    <p className="panel-subtitle">Comprehensive overview of panchayat health, infrastructure status, and citizen grievances.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline-dark" onClick={() => triggerToast("Filtering analytical metrics...")}>
                      <Filter size={16} /> Filter Data
                    </button>
                    <button className="btn btn-dark" onClick={() => triggerExport("Consolidated Panchayat Report")}>
                      <Download size={16} /> Export PDF
                    </button>
                  </div>
                </div>

                {/* 4 Stats Cards Grid */}
                <div className="grid-cols-3" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '2rem' }}>
                  <div className="card card-accent-blue" style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div className="stat-label">Total Complaints</div>
                        <div className="stat-val">1,248</div>
                      </div>
                      <span style={{ fontSize: '0.7rem', backgroundColor: '#e6fcf5', color: '#059669', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>+12%</span>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Across all village zones</div>
                  </div>

                  <div className="card card-accent-orange" style={{ padding: '1.25rem' }}>
                    <div>
                      <div className="stat-label" style={{ color: 'var(--accent-orange)' }}>Urgent Issues</div>
                      <div className="stat-val" style={{ color: 'var(--accent-orange)' }}>14</div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Resolution expected &lt; 24h</div>
                  </div>

                  <div className="card card-accent-purple" style={{ padding: '1.25rem' }}>
                    <div>
                      <div className="stat-label" style={{ color: 'var(--accent-purple)' }}>Asset Issues</div>
                      <div className="stat-val" style={{ color: 'var(--accent-purple)' }}>{assets.filter(a => a.status !== 'WORKING').length}</div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Pumps, Lights & Roads</div>
                  </div>

                  <div className="card card-accent-green" style={{ padding: '1.25rem' }}>
                    <div>
                      <div className="stat-label" style={{ color: 'var(--accent-green)' }}>Service Requests</div>
                      <div className="stat-val" style={{ color: 'var(--accent-green)' }}>42</div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Pending citizen applications</div>
                  </div>
                </div>

                {/* Analytical Charts and Asset list */}
                <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
                  <div className="card">
                    <h3>Category-wise Complaints</h3>
                    <div className="bar-chart-container">
                      <div className="chart-bar-column">
                        <div className="chart-bar" style={{ height: '140px', backgroundColor: 'var(--primary)' }}>
                          <span className="chart-bar-tooltip">480</span>
                        </div>
                        <span className="chart-bar-label">Water</span>
                      </div>
                      <div className="chart-bar-column">
                        <div className="chart-bar" style={{ height: '90px', backgroundColor: 'var(--accent-orange)' }}>
                          <span className="chart-bar-tooltip">320</span>
                        </div>
                        <span className="chart-bar-label">Roads</span>
                      </div>
                      <div className="chart-bar-column">
                        <div className="chart-bar" style={{ height: '70px', backgroundColor: 'var(--accent-green)' }}>
                          <span className="chart-bar-tooltip">210</span>
                        </div>
                        <span className="chart-bar-label">Electricity</span>
                      </div>
                      <div className="chart-bar-column">
                        <div className="chart-bar" style={{ height: '40px', backgroundColor: 'var(--accent-blue)' }}>
                          <span className="chart-bar-tooltip">140</span>
                        </div>
                        <span className="chart-bar-label">Waste</span>
                      </div>
                      <div className="chart-bar-column">
                        <div className="chart-bar" style={{ height: '25px', backgroundColor: 'var(--text-muted)' }}>
                          <span className="chart-bar-tooltip">98</span>
                        </div>
                        <span className="chart-bar-label">Others</span>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3>Village Assets Status</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600, cursor: 'pointer' }} onClick={() => triggerToast("Redirecting to map view...")}>View Map</span>
                    </div>

                    <div className="contact-list">
                      {assets.map(asset => (
                        <div className="contact-card" key={asset.id} style={{ padding: '0.65rem 1rem' }}>
                          <div>
                            <div className="contact-name">{asset.name}</div>
                            <div className="contact-role">{asset.location}</div>
                          </div>
                          <span className={`status-badge ${asset.status === 'WORKING' ? 'working' : asset.status === 'ISSUE REPORTED' ? 'issue' : 'review'}`}>
                            {asset.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Complaints Queue table */}
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3>Recent Complaints Queue</h3>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Showing {complaints.length} reports</span>
                    </div>
                  </div>

                  <div className="data-table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Title & ID</th>
                          <th>Department / Area</th>
                          <th>Priority</th>
                          <th>Assigned Officer</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {complaints.map(item => (
                          <tr key={item.id}>
                            <td>
                              <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.title}</div>
                              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.id}</div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 500 }}>{item.department}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.village}, {item.district}</div>
                            </td>
                            <td>
                              <span style={{ 
                                color: item.priority === 'HIGH' ? 'var(--accent-red)' : 'var(--text-secondary)',
                                fontWeight: 600,
                                fontSize: '0.75rem'
                              }}>
                                {item.priority}
                              </span>
                            </td>
                            <td>
                              <select 
                                className="form-select" 
                                style={{ padding: '0.25rem 0.5rem', width: 'auto', fontSize: '0.8rem' }}
                                value={item.assigned}
                                onChange={(e) => handleAssignOfficer(item.id, e.target.value)}
                              >
                                <option value="Unassigned">Unassigned</option>
                                <option value="Ramesh Kumar">Ramesh Kumar</option>
                                <option value="Sunita Singh">Sunita Singh</option>
                                <option value="Vikram Malhotra">Vikram Malhotra</option>
                              </select>
                            </td>
                            <td>
                              <span className={`status-badge ${item.status === 'RESOLVED' ? 'resolved' : item.status === 'UNDER REVIEW' ? 'review' : 'pending'}`}>
                                {item.status}
                              </span>
                            </td>
                            <td>
                              <button 
                                className="btn btn-outline-dark" 
                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                                onClick={() => triggerToast(`Details for ${item.id} (Mobile: ${item.mobile})`)}
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Projects' && (
              <div className="card">
                <h3>Projects Audit Workspace</h3>
                <p style={{ margin: '1rem 0' }}>Review ongoing contract disbursements, audits, and infrastructure quality logs.</p>
                <button className="btn btn-primary" onClick={() => triggerToast("Downloading comprehensive audit logs...")}>Download Audit Reports</button>
              </div>
            )}

            {activeTab === 'Grievances' && (
              <div className="card">
                <h3>Detailed Grievance Log</h3>
                <p style={{ margin: '1rem 0' }}>View comprehensive logs of historical complaints, citizen ratings, and officer resolution times.</p>
                <button className="btn btn-primary" onClick={() => triggerToast("Opening full grievance logs...")}>Open Grievance Register</button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* RENDER VIEW: Projects Tracker */}
      {role === 'public' && activeTab === 'Projects' && (
        <div className="container animate-fade-in">
          <div className="panel-title-container">
            <div>
              <h2 className="panel-title">Development Work Tracker</h2>
              <p className="panel-subtitle">Real-time transparency into village progress. Monitor funding, timelines, and milestones.</p>
            </div>
            <button className="btn btn-dark" onClick={() => triggerToast("Suggestion form accessible via citizen login.")}>
              Suggest Project
            </button>
          </div>

          <ProjectsTracker 
            ideas={ideas} 
            handleUpvote={handleUpvote} 
            upvotedIdeas={upvotedIdeas} 
            handleIdeaSubmit={handleIdeaSubmit} 
            newIdeaText={newIdeaText}
            setNewIdeaText={setNewIdeaText}
            triggerToast={triggerToast}
          />
        </div>
      )}

      {/* RENDER VIEW: Directory */}
      {role === 'public' && activeTab === 'Directory' && (
        <div className="container animate-fade-in">
          <h2>Gram Panchayat Directory</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Direct contact information of village governance and administration officials.</p>
          
          <div className="grid-cols-2">
            <div className="card">
              <h3>Elected Representatives</h3>
              <div className="contact-list" style={{ marginTop: '1rem' }}>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Shri Rameshwar Singh</div>
                    <div className="contact-role">Sarpanch (President)</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling Sarpanch...")}><Phone size={16} /></button>
                </div>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Smt. Anjali Devi</div>
                    <div className="contact-role">Up-Sarpanch (Vice President)</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling Up-Sarpanch...")}><Phone size={16} /></button>
                </div>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Shri Rajesh Mandal</div>
                    <div className="contact-role">Ward Member (Ward 3)</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling Rajesh Mandal...")}><Phone size={16} /></button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Administrative Officers</h3>
              <div className="contact-list" style={{ marginTop: '1rem' }}>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Smt. Sunita Verma</div>
                    <div className="contact-role">Village Development Officer (VDO)</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling VDO...")}><Phone size={16} /></button>
                </div>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Vikram Singh</div>
                    <div className="contact-role">Panchayat Karmi (Clerk)</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling Clerk Vikram...")}><Phone size={16} /></button>
                </div>
                <div className="contact-card">
                  <div>
                    <div className="contact-name">Dr. Kavita Rao</div>
                    <div className="contact-role">PHC Medical Officer</div>
                  </div>
                  <button className="contact-call-btn" onClick={() => triggerToast("Calling Medical Officer...")}><Phone size={16} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--primary)' }}>Gram Sevak</div>
            <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>© 2025 Panchayat Management System. Government of India Initiative.</div>
          </div>
          <ul className="footer-links">
            <li><span className="footer-link" style={{ cursor: 'pointer' }} onClick={() => triggerToast("Privacy Policy page coming soon...")}>Privacy Policy</span></li>
            <li><span className="footer-link" style={{ cursor: 'pointer' }} onClick={() => triggerToast("Terms of Service page coming soon...")}>Terms of Service</span></li>
            <li><span className="footer-link" style={{ cursor: 'pointer' }} onClick={() => triggerToast("Opening Help Desk support...")}>Help Desk</span></li>
            <li><span className="footer-link" style={{ cursor: 'pointer' }} onClick={() => triggerToast("Opening Contact form...")}>Contact Us</span></li>
          </ul>
        </div>
      </footer>

      {/* ADVANCED GRIEVANCE FILING MODAL */}
      {showGrievanceModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <h3>Register Complaint</h3>
              <button className="modal-close-btn" onClick={() => {
                setShowGrievanceModal(false);
                setSentOtp(null);
                setIsOtpVerified(false);
                setShowOtpField(false);
              }}>
                <LogOut size={20} />
              </button>
            </div>

            <form onSubmit={handleGrievanceSubmit}>
              <div className="form-group">
                <label className="form-label">District</label>
                <select 
                  className="form-select"
                  value={newGrievance.district}
                  onChange={(e) => setNewGrievance({ ...newGrievance, district: e.target.value })}
                >
                  <option value="Lakhisarai">Lakhisarai</option>
                  <option value="Patna">Patna</option>
                  <option value="Munger">Munger</option>
                  <option value="Begusarai">Begusarai</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Village</label>
                <select 
                  className="form-select"
                  value={newGrievance.village}
                  onChange={(e) => setNewGrievance({ ...newGrievance, village: e.target.value })}
                >
                  <option value="Pipariya">Pipariya</option>
                  <option value="Rampur">Rampur</option>
                  <option value="Hasanpur">Hasanpur</option>
                  <option value="Dumar">Dumar</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Complaint Department</label>
                <select 
                  className="form-select"
                  value={newGrievance.department}
                  onChange={(e) => {
                    let cat = 'Water';
                    if (e.target.value === 'Roads & Highways') cat = 'Roads';
                    if (e.target.value === 'Electricity Board') cat = 'Electricity';
                    if (e.target.value === 'Sanitation & Waste') cat = 'Waste';
                    setNewGrievance({ ...newGrievance, department: e.target.value, category: cat });
                  }}
                >
                  <option value="Water Works">Water Works Cell</option>
                  <option value="Roads & Highways">Roads & Pathways Department</option>
                  <option value="Electricity Board">Electricity Board</option>
                  <option value="Sanitation & Waste">Sanitation & Sewage Disposal</option>
                  <option value="Public Health">Public Health & Hygiene</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Complaint Title / Issue</label>
                <input 
                  type="text" 
                  placeholder="Summarize the issue..." 
                  className="form-input"
                  value={newGrievance.title}
                  onChange={(e) => setNewGrievance({ ...newGrievance, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  className="form-input" 
                  rows="2" 
                  placeholder="Provide precise location landmarks and severity..."
                  value={newGrievance.desc}
                  onChange={(e) => setNewGrievance({ ...newGrievance, desc: e.target.value })}
                ></textarea>
              </div>

              {/* Mobile and OTP verification row */}
              <div className="form-group" style={{ border: '1px solid var(--border-color)', padding: '0.75rem', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
                <label className="form-label">Mobile Number (Verification Required)</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: showOtpField ? '0.75rem' : 0 }}>
                  <input 
                    type="tel" 
                    placeholder="Enter 10-digit mobile" 
                    className="form-input"
                    value={newGrievance.mobile}
                    onChange={(e) => setNewGrievance({ ...newGrievance, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    disabled={isOtpVerified}
                    required
                  />
                  {!isOtpVerified && (
                    <button type="button" className="btn btn-dark" style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', padding: '0 1rem' }} onClick={handleSendOtp}>
                      {showOtpField ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                </div>

                {showOtpField && !isOtpVerified && (
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} className="animate-fade-in">
                    <input 
                      type="text" 
                      placeholder="Enter 4-digit OTP" 
                      className="form-input"
                      value={newGrievance.otp}
                      onChange={(e) => setNewGrievance({ ...newGrievance, otp: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      required
                    />
                    <button type="button" className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0 1rem' }} onClick={handleVerifyOtp}>
                      Verify
                    </button>
                  </div>
                )}

                {isOtpVerified && (
                  <div style={{ color: 'var(--accent-green)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                    <Check size={14} /> Mobile number verified successfully!
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1, color: 'var(--primary)', borderColor: 'var(--border-color)' }} onClick={() => {
                  setShowGrievanceModal(false);
                  setSentOtp(null);
                  setIsOtpVerified(false);
                  setShowOtpField(false);
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={!isOtpVerified}>
                  Register Complaint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Subcomponent: ProjectsTracker
function ProjectsTracker({ 
  ideas, 
  handleUpvote, 
  upvotedIdeas, 
  handleIdeaSubmit, 
  newIdeaText, 
  setNewIdeaText,
  triggerToast
}) {
  return (
    <div className="grid-cols-3 animate-fade-in" style={{ gridTemplateColumns: '2.2fr 1.1fr', gap: '2rem' }}>
      <div>
        <h3 style={{ marginBottom: '1.25rem' }}>Active Infrastructure Projects</h3>
        
        {/* Project Card 1 */}
        <div className="project-card education">
          <div className="project-header">
            <div>
              <span className="tag tag-announcement">Education</span>
              <h4 style={{ fontSize: '1.15rem', marginTop: '0.25rem' }}>New School Building</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Construction of a secondary wing with 4 smart classrooms and a dedicated computer lab facility.</p>
            </div>
            <div className="project-budget-badge">
              <div className="project-budget-label">Budget Allocated</div>
              <div className="project-budget-val">₹42,50,000</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
            <span>Progress (Foundation & Framing)</span>
            <span style={{ fontWeight: 600 }}>60%</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: '60%', backgroundColor: 'var(--accent-blue)' }}></div>
          </div>

          <div className="project-details-grid">
            <div className="project-detail-item">
              <span className="project-detail-label">Contractor</span>
              <span className="project-detail-val">Shiva Infracon Pvt. Ltd.</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Current Stage</span>
              <span className="project-detail-val">Roof Casting</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Est. Completion</span>
              <span className="project-detail-val">Oct 24, 2025</span>
            </div>
          </div>
        </div>

        {/* Project Card 2 */}
        <div className="project-card infrastructure">
          <div className="project-header">
            <div>
              <span className="tag tag-notice">Infrastructure</span>
              <h4 style={{ fontSize: '1.15rem', marginTop: '0.25rem' }}>Main Road Concrete Paving</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Upgrading the 2.5km village central artery from gravel to high-grade reinforced concrete.</p>
            </div>
            <div className="project-budget-badge" style={{ backgroundColor: 'var(--accent-orange-light)', color: 'var(--accent-orange)' }}>
              <div className="project-budget-label">Budget Allocated</div>
              <div className="project-budget-val">₹18,20,000</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
            <span>Progress (Levelling phase)</span>
            <span style={{ fontWeight: 600 }}>35%</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: '35%', backgroundColor: 'var(--accent-orange)' }}></div>
          </div>

          <div className="project-details-grid">
            <div className="project-detail-item">
              <span className="project-detail-label">Contractor</span>
              <span className="project-detail-val">Gram Vikas Cooperatives</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Current Stage</span>
              <span className="project-detail-val">Material Procured</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Est. Completion</span>
              <span className="project-detail-val">Dec 12, 2025</span>
            </div>
          </div>
        </div>

        {/* Project Card 3 */}
        <div className="project-card utilities">
          <div className="project-header">
            <div>
              <span className="tag tag-order">Utilities</span>
              <h4 style={{ fontSize: '1.15rem', marginTop: '0.25rem' }}>Solar Street Light Installation</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Installation of 50 standalone solar-powered LED poles across major intersections for safety.</p>
            </div>
            <div className="project-budget-badge">
              <div className="project-budget-label">Budget Allocated</div>
              <div className="project-budget-val">₹6,80,000</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
            <span>Progress (Assembly & Mounting)</span>
            <span style={{ fontWeight: 600 }}>85%</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: '85%', backgroundColor: 'var(--accent-green)' }}></div>
          </div>

          <div className="project-details-grid">
            <div className="project-detail-item">
              <span className="project-detail-label">Contractor</span>
              <span className="project-detail-val">Urja Solar Ltd.</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Current Stage</span>
              <span className="project-detail-val">Pole Erection</span>
            </div>
            <div className="project-detail-item">
              <span className="project-detail-label">Est. Completion</span>
              <span className="project-detail-val">Sep 30, 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upvote Board & Summary */}
      <div>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3>Village Ideas Box</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Upvote project proposals you want the Panchayat to prioritize next year.</p>
          
          <div className="idea-list">
            {ideas.map(idea => (
              <div className="idea-card" key={idea.id}>
                <button 
                  className={`upvote-button ${upvotedIdeas.includes(idea.id) ? 'upvoted' : ''}`}
                  onClick={() => handleUpvote(idea.id)}
                >
                  <ThumbsUp size={14} />
                  <span className="upvote-count">{idea.votes}</span>
                </button>
                <div className="idea-content">
                  <h5 className="idea-title">{idea.title}</h5>
                  <p className="idea-desc">{idea.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleIdeaSubmit} className="idea-input-row">
            <input 
              type="text" 
              placeholder="Suggest a new idea..." 
              className="idea-text-input"
              value={newIdeaText}
              onChange={(e) => setNewIdeaText(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-dark" style={{ padding: '0.5rem' }}>
              <Send size={14} />
            </button>
          </form>
        </div>

        <div className="card bg-blue-soft" style={{ border: '1px solid #bfdbfe' }}>
          <h4 style={{ marginBottom: '0.75rem' }}>Quick Summary</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Active Projects:</span>
              <span style={{ fontWeight: 700 }}>03</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Total Budget:</span>
              <span style={{ fontWeight: 700 }}>₹67.5L</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>Completion Avg:</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>60%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
