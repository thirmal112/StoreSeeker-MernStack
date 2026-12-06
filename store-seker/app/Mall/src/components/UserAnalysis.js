import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { sampleUsers } from '../data/sampleUsers';

const UserAnalysis = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dataSource, setDataSource] = useState('simulated'); // 'live' or 'simulated'

  // State for Real Backend Data
  const [liveData, setLiveData] = useState(null);
  const [users, setUsers] = useState([]);

  // State for Simulated/Processed Analytics
  const [analytics, setAnalytics] = useState({
    genderData: [],
    ageData: [],
    occupationData: [],
    locationData: [],
    spendingData: [],
    registrationData: [],
    summary: {}
  });

  useEffect(() => {
    // 1. Process Simulated Data Initially
    processSimulatedData();

    // 2. Fetch Live Data
    fetchLiveAnalytics();
  }, []);

  const fetchLiveAnalytics = async () => {
    try {
      const [analyticsRes, usersRes] = await Promise.all([
        axios.get('http://localhost:5000/api/analytics/dashboard'),
        axios.get('http://localhost:5000/api/admin/users')
      ]);

      if (analyticsRes.data && analyticsRes.data.success) {
        setLiveData(analyticsRes.data.data);
      }

      if (usersRes.data && usersRes.data.success) {
        setUsers(usersRes.data.data);
      }

    } catch (err) {
      console.error("Failed to fetch live analytics", err);
    }
  };

  const processSimulatedData = () => {
    // Re-using the robust calculation logic for the sample data
    // Gender classification
    const genderCount = sampleUsers.reduce((acc, user) => {
      acc[user.gender] = (acc[user.gender] || 0) + 1;
      return acc;
    }, {});
    const genderChartData = Object.keys(genderCount).map(gender => ({
      name: gender,
      value: genderCount[gender],
      percentage: ((genderCount[gender] / sampleUsers.length) * 100).toFixed(1)
    }));

    // Age classification
    const ageGroups = { '18-25': 0, '26-35': 0, '36-45': 0, '46-55': 0, '56+': 0 };
    sampleUsers.forEach(user => {
      const age = new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear();
      if (age >= 18 && age <= 25) ageGroups['18-25']++;
      else if (age >= 26 && age <= 35) ageGroups['26-35']++;
      else if (age >= 36 && age <= 45) ageGroups['36-45']++;
      else if (age >= 46 && age <= 55) ageGroups['46-55']++;
      else if (age >= 56) ageGroups['56+']++;
    });
    const ageChartData = Object.keys(ageGroups).map(group => ({
      name: group,
      value: ageGroups[group],
      percentage: ((ageGroups[group] / sampleUsers.length) * 100).toFixed(1)
    }));

    // Occupation
    const occupationCount = sampleUsers.reduce((acc, user) => {
      acc[user.occupation] = (acc[user.occupation] || 0) + 1;
      return acc;
    }, {});
    const occupationChartData = Object.keys(occupationCount).map(occupation => ({
      name: occupation,
      value: occupationCount[occupation],
      percentage: ((occupationCount[occupation] / sampleUsers.length) * 100).toFixed(1)
    })).sort((a, b) => b.value - a.value);

    // Location
    const locationCount = sampleUsers.reduce((acc, user) => {
      const state = user.address?.state || 'Unknown';
      acc[state] = (acc[state] || 0) + 1;
      return acc;
    }, {});
    const locationChartData = Object.keys(locationCount).map(state => ({
      name: state,
      value: locationCount[state],
      percentage: ((locationCount[state] / sampleUsers.length) * 100).toFixed(1)
    })).sort((a, b) => b.value - a.value);

    // Registration timeline (monthly)
    const registrationCount = sampleUsers.reduce((acc, user) => {
      const month = new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});
    const registrationChartData = Object.keys(registrationCount).map(month => ({
      name: month,
      value: registrationCount[month]
    }));

    // Spending (Simulated)
    const spendingPatterns = {
      'Software Engineer': { avg: 450 }, 'Teacher': { avg: 320 }, 'Designer': { avg: 380 },
      'Doctor': { avg: 550 }, 'Lawyer': { avg: 480 }, 'Engineer': { avg: 420 }, 'Student': { avg: 180 }
    };
    const spendingChartData = occupationChartData.map(occ => ({
      occupation: occ.name,
      avgSpending: spendingPatterns[occ.name]?.avg || 300,
      userCount: occ.value,
      totalPotential: (spendingPatterns[occ.name]?.avg || 300) * occ.value
    })).sort((a, b) => b.totalPotential - a.totalPotential);

    // Interest/Category Derivation (New Logic for "Different Categories")
    const interestCounts = {};
    sampleUsers.forEach(user => {
      let interests = [];
      const age = new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear();

      // Demographic-based interest mapping
      if (age < 25) interests.push('Fashion', 'Tech', 'Entertainment');
      else if (age < 35) interests.push('Tech', 'Fitness', 'Travel');
      else if (age < 50) interests.push('Home Decor', 'Wellness', 'Dining');
      else interests.push('Health', 'Gifts', 'Gardening');

      // Occupation-based boosts
      if (user.occupation.includes('Engineer') || user.occupation.includes('Developer')) interests.push('Tech');
      if (user.occupation.includes('Designer') || user.occupation.includes('Artist')) interests.push('Art & Design');
      if (user.occupation.includes('Doctor') || user.occupation.includes('Nurse')) interests.push('Wellness');

      interests.forEach(i => interestCounts[i] = (interestCounts[i] || 0) + 1);
    });

    const interestChartData = Object.keys(interestCounts)
      .map(k => ({ name: k, value: interestCounts[k] }))
      .sort((a, b) => b.value - a.value);

    // Summary

    setAnalytics({
      genderData: genderChartData,
      ageData: ageChartData,
      occupationData: occupationChartData,
      locationData: locationChartData,
      spendingData: spendingChartData,
      registrationData: registrationChartData,
      interestData: interestChartData,
      summary: {
        totalUsers: sampleUsers.length,
        avgAge: 32,
        totalPotentialRevenue: spendingChartData.reduce((sum, item) => sum + item.totalPotential, 0),
        avgMonthlyRegistrations: 45
      }
    });
  };

  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#06b6d4'];

  // --- CHART COMPONENTS ---
  const DonutChart = ({ data, size = 180 }) => {
    let cumulativePercent = 0;
    const gradient = data.map((item, index) => {
      const start = cumulativePercent;
      const percent = parseFloat(item.percentage);
      cumulativePercent += percent;
      return `${COLORS[index % COLORS.length]} ${start}% ${cumulativePercent}%`;
    }).join(', ');
    return (
      <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%', background: `conic-gradient(${gradient})`, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: size * 0.6, height: size * 0.6, background: 'var(--surface, #212529)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{data.reduce((a, b) => a + b.value, 0)}</span>
          <span style={{ fontSize: '0.7rem', color: '#adb5bd' }}>Total</span>
        </div>
      </div>
    );
  };

  const BarChart = ({ data }) => (
    <div className="d-flex align-items-end justify-content-around h-100 p-2">
      {data.map((d, i) => {
        const maxVal = Math.max(...data.map(x => x.value)) || 1;
        // Scale to max 80% to leave room for text labels
        const height = Math.max(10, (d.value / maxVal) * 80);
        return (
          <div key={i} className="d-flex flex-column align-items-center justify-content-end h-100" style={{ width: '12%' }}>
            <div style={{ marginBottom: 5, fontWeight: 'bold', fontSize: '0.8rem', color: '#fff' }}>{d.value}</div>
            <div style={{
              width: '100%',
              height: `${height}%`,
              background: COLORS[i % COLORS.length],
              borderRadius: '6px 6px 0 0',
              transition: 'height 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 0 10px rgba(0,0,0,0.3)'
            }}></div>
            <div className="mt-2 small text-truncate w-100 text-center text-white-50">{d.name || d.month}</div>
          </div>
        )
      })}
    </div>
  );

  const HorizontalBarChart = ({ data }) => (
    <div className="d-flex flex-column justify-content-center h-100 p-2">
      {data.slice(0, 5).map((d, i) => {
        const maxVal = Math.max(...data.map(x => x.value));
        const width = Math.max(10, (d.value / maxVal) * 100);
        return (
          <div key={i} className="mb-3 w-100">
            <div className="d-flex justify-content-between text-white-50 small mb-1">
              <span>{d.name}</span>
              <span>{d.value}</span>
            </div>
            <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', height: '8px' }}>
              <div style={{
                width: `${width}%`,
                height: '100%',
                background: COLORS[i % COLORS.length],
                borderRadius: '4px',
                transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
              }}></div>
            </div>
          </div>
        )
      })}
    </div>
  );

  return (
    <div className="container-fluid py-5 fade-in" style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8f9fa' }}>
      <div className="container">

        {/* Header & Controls */}
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h1 className="fw-bold mb-1" style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Intelligence Hub
            </h1>
            <p className="text-white-50 mb-0">Advanced business analytics and predictive tracking.</p>
          </div>

          <div className="bg-dark p-1 rounded-pill border border-secondary d-flex">
            <button
              onClick={() => setDataSource('simulated')}
              className={`btn btn-sm rounded-pill px-3 ${dataSource === 'simulated' ? 'btn-primary' : 'btn-dark text-secondary'}`}
            >
              🔮 Forecast Data
            </button>
            <button
              onClick={() => setDataSource('live')}
              className={`btn btn-sm rounded-pill px-3 ${dataSource === 'live' ? 'btn-success' : 'btn-dark text-secondary'}`}
            >
              📡 Live DB Data
            </button>
          </div>
        </div>

        {/* LIVE DATA WARNING/EMPTY STATE */}
        {dataSource === 'live' && (!liveData || !liveData.users || liveData.users.total === 0) && (
          <div className="alert alert-warning d-flex align-items-center mb-4">
            <span>⚠️ No significant live data found in database. Switch to <b>Forecast Data</b> to see the dashboard capabilities with sample data.</span>
          </div>
        )}

        {/* STATS CARDS */}
        <div className="row g-4 mb-5">
          {[
            {
              label: 'Total Users',
              value: dataSource === 'live' ? liveData?.users?.total || 0 : analytics.summary.totalUsers,
              icon: '👥', color: '#6366f1'
            },
            {
              label: 'Revenue',
              value: dataSource === 'live' ? `$${(liveData?.financials?.totalRevenue || 0).toLocaleString()}` : `$${(analytics.summary.totalPotentialRevenue || 0).toLocaleString()}`,
              icon: '💰', color: '#10b981'
            },
            {
              label: 'Avg Order Value',
              value: dataSource === 'live' ? `$${Math.round(liveData?.financials?.avgOrderValue || 0)}` : '$342',
              icon: '💳', color: '#f59e0b'
            },
            {
              label: 'Rewards Claimed',
              value: dataSource === 'live' ? liveData?.rewards?.total || 0 : '142',
              icon: '🎁', color: '#8b5cf6'
            },
            {
              label: 'Active Trends',
              value: dataSource === 'live' ? `${liveData?.users?.newThisMonth || 0} New` : '+12% Growth',
              icon: '📈', color: '#ec4899'
            },
          ].map((stat, i) => (
            <div key={i} className="col-md-3">
              <div className="p-4 h-100 rounded-3" style={{ background: 'rgba(255,255,255,0.05)', borderLeft: `4px solid ${stat.color}` }}>
                <div className="d-flex justify-content-between">
                  <div>
                    <h2 className="fw-bold mb-0 text-white">{stat.value}</h2>
                    <p className="text-white-50 mb-0 small text-uppercase fw-bold">{stat.label}</p>
                  </div>
                  <div style={{ fontSize: '2rem', opacity: 0.5, color: stat.color }}>{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MAIN TABS */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
          {['overview', 'users', 'hints', 'demographics', 'financials'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`btn px-4 py-2 rounded-pill fw-bold transition-all ${activeTab === tab ? 'btn-primary shadow-lg' : 'btn-outline-secondary text-light'}`}
              style={{
                textTransform: 'capitalize',
                minWidth: '120px',
                whiteSpace: 'nowrap'
              }}
            >
              {tab === 'hints' ? '💡 Hints' : tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="row g-4 fade-in">
            {/* 1. SALES TRENDS */}
            <div className="col-md-8">
              <div className="p-4 h-100 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold m-0 text-white">📊 Sales Performance Trend</h4>
                  <span className="badge bg-secondary">Last 6 Months</span>
                </div>
                <div style={{ height: 250 }}>
                  <BarChart data={
                    dataSource === 'live'
                      ? (liveData?.trends?.length > 0 ? liveData.trends.map(t => ({ name: t.month, value: t.sales })) : [{ name: 'No Data', value: 0 }])
                      : analytics.registrationData.map(d => ({ name: d.name, value: d.value * 150 })) // Simulated sales curve
                  } />
                </div>
              </div>
            </div>

            {/* 2. REWARDS TRENDS */}
            <div className="col-md-4">
              <div className="p-4 h-100 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold m-0 text-white">🎁 Rewards Claimed</h4>
                  <span className="badge bg-secondary">Engagement</span>
                </div>
                <div style={{ height: 250 }}>
                  <BarChart data={
                    dataSource === 'live'
                      ? (liveData?.rewards?.trends?.length > 0 ? liveData?.rewards?.trends?.map(t => ({ name: t.month, value: t.count })) : [{ name: 'No Data', value: 0 }])
                      : [{ name: 'Jan', value: 20 }, { name: 'Feb', value: 35 }, { name: 'Mar', value: 45 }, { name: 'Apr', value: 30 }, { name: 'May', value: 55 }, { name: 'Jun', value: 40 }]
                  } />
                </div>
              </div>
            </div>

            {/* 3. TOP SHOPPER INTERESTS */}
            <div className="col-md-4">
              <div className="p-4 h-100 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <h4 className="fw-bold mb-4 text-white">🔥 Shopper Interests</h4>
                <div className="d-flex flex-column gap-3">
                  {(dataSource === 'live' ? (liveData?.categories || []) : (analytics.interestData || []).slice(0, 5)).map((item, i) => (
                    <div key={i} className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-2">
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i] }}></span>
                        <span className="fw-bold text-light">{item.name}</span>
                      </div>
                      <span className="badge bg-dark border border-secondary text-light">{item.value}%</span>
                    </div>
                  ))}
                  {dataSource === 'live' && (!liveData?.categories?.length) && <p className="text-white-50 text-center mt-5">No category data available yet.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB (NEW) */}
        {activeTab === 'users' && (
          <div className="fade-in">
            <div className="glass-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0 text-white">👥 User Directory</h4>
                <span className="badge bg-secondary">{dataSource === 'live' ? users.length : sampleUsers.length} Users</span>
              </div>

              <div className="table-responsive">
                <table className="table table-dark table-hover mb-0" style={{ background: 'transparent' }}>
                  <thead>
                    <tr>
                      <th className="py-3 bg-transparent border-bottom border-secondary text-white-50">User</th>
                      <th className="py-3 bg-transparent border-bottom border-secondary text-white-50">Role</th>
                      <th className="py-3 bg-transparent border-bottom border-secondary text-white-50">Occupation</th>
                      <th className="py-3 bg-transparent border-bottom border-secondary text-white-50">Points</th>
                      <th className="py-3 bg-transparent border-bottom border-secondary text-white-50">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(dataSource === 'live' ? users : sampleUsers).map((user, i) => (
                      <tr key={i}>
                        <td className="py-3 align-middle bg-transparent border-bottom border-secondary">
                          <div className="d-flex align-items-center gap-3">
                            <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                              style={{ width: 40, height: 40, background: COLORS[i % COLORS.length], color: '#fff' }}>
                              {user.firstName ? user.firstName[0] : (user.username ? user.username[0].toUpperCase() : 'U')}
                            </div>
                            <div>
                              <div className="fw-bold text-white">{user.firstName} {user.lastName}</div>
                              <div className="small text-white-50">@{user.username}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 align-middle bg-transparent border-bottom border-secondary">
                          <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{user.role || 'User'}</span>
                        </td>
                        <td className="py-3 align-middle bg-transparent border-bottom border-secondary text-white-50">
                          {user.occupation || 'N/A'}
                        </td>
                        <td className="py-3 align-middle bg-transparent border-bottom border-secondary">
                          <div className="d-flex align-items-center gap-2">
                            <span className="text-warning">🏆</span>
                            <span className="fw-bold text-white">{user.points || 0}</span>
                            <span className="badge bg-dark border border-secondary text-muted" style={{ fontSize: '0.65rem' }}>{user.membershipTier || 'Bronze'}</span>
                          </div>
                        </td>
                        <td className="py-3 align-middle bg-transparent border-bottom border-secondary text-white-50">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* HINTS TAB (NEW) */}
        {activeTab === 'hints' && (
          <div className="fade-in">
            <div className="row g-4">
              {/* Intro Card */}
              <div className="col-12">
                <div className="p-4 rounded-3 text-center" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h2 className="display-6 fw-bold text-white mb-2">🚀 Business Growth Engine</h2>
                  <p className="lead text-white-50 mb-0">AI-driven insights to maximize your mall's potential.</p>
                </div>
              </div>

              {/* Suggestions Grid */}
              {(dataSource === 'live' ? (liveData?.hints || []) : [
                { title: "Target 'Doctors'", type: 'success', icon: '💰', desc: "Doctors have the highest average spending ($550). Create premium wellness bundles." },
                { title: "Boost 'Student' Sales", type: 'warning', icon: '📢', desc: "Students visit often but spend less. Offer student discounts on food & tech." },
                { title: "Expand 'Tech' Inventory", type: 'primary', icon: '🔥', desc: "Tech is the most interacted category. Stock up on accessories." }
              ]).map((hint, i) => (
                <div key={i} className="col-md-4">
                  <div className="h-100 p-4 rounded-3 d-flex flex-column"
                    style={{
                      background: hint.type === 'success' ? 'rgba(16, 185, 129, 0.1)' :
                        hint.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' :
                          'rgba(59, 130, 246, 0.1)',
                      border: `1px solid ${hint.type === 'success' ? '#10b981' : hint.type === 'warning' ? '#f59e0b' : '#3b82f6'}`
                    }}>
                    <div className="d-flex justify-content-between mb-3">
                      <span style={{ fontSize: '2rem' }}>{hint.icon}</span>
                      <span className={`badge ${hint.type === 'success' ? 'bg-success' : hint.type === 'warning' ? 'bg-warning text-dark' : 'bg-primary'}`}>
                        {hint.type === 'success' ? 'High Opportunity' : hint.type === 'warning' ? 'Engagement' : 'Inventory'}
                      </span>
                    </div>
                    <h4 className="fw-bold text-white mb-2">{hint.title}</h4>
                    <p className="text-white-50 flex-grow-1">{hint.desc}</p>
                    <button className="btn btn-sm btn-outline-light mt-3 w-100">Apply Strategy →</button>
                  </div>
                </div>
              ))}

              {dataSource === 'live' && (!liveData?.hints || liveData.hints.length === 0) && (
                <div className="col-12 text-center py-5">
                  <p className="text-white-50">Need more sales data to generate insights.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DEMOGRAPHICS TAB */}
        {activeTab === 'demographics' && (
          <div className="row g-4 fade-in">
            {/* GENDER */}
            <div className="col-md-4">
              <div className="glass-card p-4 h-100 text-center text-white">
                <h4 className="fw-bold mb-4">Gender Split</h4>
                <div className="d-flex justify-content-center">
                  {dataSource === 'live' && (!liveData?.users?.genderSplits || liveData?.users?.genderSplits?.length === 0)
                    ? <p className="text-muted py-5">No demographic data</p>
                    : <DonutChart data={dataSource === 'live'
                      ? liveData.users.genderSplits.map(g => ({ name: g._id || 'Unknown', value: g.count, percentage: (g.count / (liveData.users.total || 1) * 100).toFixed(1) }))
                      : analytics.genderData
                    } size={160} />
                  }
                </div>
                <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
                  {(dataSource === 'live' ? (liveData?.users?.genderSplits || []) : analytics.genderData).map((d, i) => (
                    <div key={i} className="d-flex align-items-center gap-1 small text-white-50">
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i] }}></span> {d.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AGE DISTRIBUTION */}
            <div className="col-md-8">
              <div className="glass-card p-4 h-100 text-white">
                <h4 className="fw-bold mb-4">Age Distribution</h4>
                <div style={{ height: 250 }}>
                  <BarChart data={dataSource === 'live' ? [] : analytics.ageData} />
                  {dataSource === 'live' && <div className="text-center text-white-50 mt-5">Real-time age analytics requires DOB data.</div>}
                </div>
              </div>
            </div>

            {/* OCCUPATION (NEW) */}
            <div className="col-md-6">
              <div className="glass-card p-4 h-100 text-white">
                <h4 className="fw-bold mb-4">Top Occupations</h4>
                {dataSource === 'live'
                  ? <p className="text-white-50">Career data unavailable in live mode.</p>
                  : <HorizontalBarChart data={analytics.occupationData} />
                }
              </div>
            </div>

            {/* GEOGRAPHIC (NEW) */}
            <div className="col-md-6">
              <div className="glass-card p-4 h-100 text-white">
                <h4 className="fw-bold mb-4">Geographic Distribution</h4>
                {dataSource === 'live'
                  ? <p className="text-white-50">Location data unavailable in live mode.</p>
                  : <HorizontalBarChart data={analytics.locationData} />
                }
              </div>
            </div>
          </div>
        )}

        {/* FINANCIALS TAB */}
        {activeTab === 'financials' && (
          <div className="row g-4 fade-in">
            <div className="col-12">
              <div className="glass-card p-4 text-white">
                <h4 className="fw-bold mb-4">💰 Revenue Potential by Occupation</h4>
                <div className="table-responsive">
                  <table className="table" style={{ color: '#fff' }}>
                    <thead>
                      <tr>
                        <th>Occupation</th>
                        <th>Users</th>
                        <th>Avg. Spending</th>
                        <th>Total Potential</th>
                        <th>Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(dataSource === 'live' ? (liveData?.spendingByOccupation || []) : analytics.spendingData).map((row, i) => (
                        <tr key={i} style={{ verticalAlign: 'middle', borderBottomColor: 'rgba(255,255,255,0.1)' }}>
                          <td className="fw-bold">{row.occupation}</td>
                          <td>{row.userCount}</td>
                          <td>${row.avgSpending}</td>
                          <td className="fw-bold text-success">${row.totalPotential.toLocaleString()}</td>
                          <td>
                            <div className="progress" style={{ height: '6px', width: '100px', background: 'rgba(255,255,255,0.1)' }}>
                              <div className="progress-bar" style={{
                                width: `${(row.totalPotential / (dataSource === 'live' ? (liveData?.financials?.totalRevenue || 1) : analytics.summary.totalPotentialRevenue) * 100).toFixed(0)}%`,
                                background: COLORS[i % COLORS.length]
                              }}></div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserAnalysis;
