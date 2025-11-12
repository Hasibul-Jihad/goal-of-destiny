const { useState, useEffect } = React;

// API Base URL
const API_BASE = '/api';

// Simple Icon Components
const PlusIcon = () => (
    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
);

const SearchIcon = () => (
    <svg className="icon search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const CalendarIcon = () => (
    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const UserIcon = () => (
    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const ArrowLeftIcon = () => (
    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const EditIcon = () => (
    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const TrashIcon = () => (
    <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const NewspaperIcon = () => (
    <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
);

function GoalOfDestiny() {
    const [articles, setArticles] = useState([]);
    const [view, setView] = useState('home');
    const [currentArticle, setCurrentArticle] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [user, setUser] = useState(null);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState('login');
    
    const [formData, setFormData] = useState({
        title: '',
        category: 'football',
        author: '',
        content: '',
        excerpt: '',
        imageUrl: ''
    });

    const [authFormData, setAuthFormData] = useState({
        username: '',
        email: '',
        password: '',
        full_name: ''
    });

    useEffect(() => {
        checkAuth();
        loadArticles();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await fetch(`${API_BASE}/auth/check`, { credentials: 'include' });
            const data = await response.json();
            if (data.authenticated) {
                setUser(data.user);
            }
        } catch (error) {
            console.error('Error checking auth:', error);
        }
    };

    const loadArticles = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/articles`);
            const data = await response.json();
            
            if (data.success) {
                setArticles(data.articles);
            } else {
                console.error('Failed to load articles:', data.error);
            }
        } catch (error) {
            console.error('Error loading articles:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    username: authFormData.username,
                    password: authFormData.password
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setUser(data.user);
                setShowAuthModal(false);
                setAuthFormData({ username: '', email: '', password: '', full_name: '' });
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error('Error logging in:', error);
            alert('Error logging in');
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(authFormData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                setUser(data.user);
                setShowAuthModal(false);
                setAuthFormData({ username: '', email: '', password: '', full_name: '' });
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error('Error registering:', error);
            alert('Error registering');
        }
    };

    const handleLogout = async () => {
        try {
            await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                credentials: 'include'
            });
            setUser(null);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    const saveArticle = async () => {
        if (!user) {
            alert('Please login to create articles');
            setShowAuthModal(true);
            return;
        }

        if (!formData.title || !formData.content) {
            alert('Please fill in title and content');
            return;
        }

        setSaving(true);
        
        const articleData = {
            ...formData,
            author: formData.author || user.full_name || user.username,
            timestamp: editMode ? currentArticle.timestamp : Date.now(),
            updatedAt: Date.now()
        };

        try {
            let response;
            
            if (editMode) {
                const numericId = parseInt(currentArticle.id.replace('article_', ''));
                response = await fetch(`${API_BASE}/articles/${numericId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(articleData)
                });
            } else {
                response = await fetch(`${API_BASE}/articles`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(articleData)
                });
            }
            
            const data = await response.json();
            
            if (data.success) {
                await loadArticles();
                resetForm();
                setView('home');
            } else {
                alert('Failed to save article: ' + data.error);
            }
        } catch (error) {
            console.error('Error saving article:', error);
            alert('Error saving article');
        } finally {
            setSaving(false);
        }
    };

    const deleteArticle = async (id) => {
        if (!confirm('Are you sure you want to delete this article?')) {
            return;
        }
        
        try {
            const numericId = parseInt(id.replace('article_', ''));
            const response = await fetch(`${API_BASE}/articles/${numericId}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            
            const data = await response.json();
            
            if (data.success) {
                await loadArticles();
                if (currentArticle?.id === id) {
                    setView('home');
                }
            } else {
                alert('Failed to delete article: ' + data.error);
            }
        } catch (error) {
            console.error('Error deleting article:', error);
            alert('Error deleting article');
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            category: 'football',
            author: '',
            content: '',
            excerpt: '',
            imageUrl: ''
        });
        setEditMode(false);
        setCurrentArticle(null);
    };

    const startEdit = (article) => {
        if (!user) {
            alert('Please login to edit articles');
            setShowAuthModal(true);
            return;
        }

        setFormData({
            title: article.title,
            category: article.category,
            author: article.author,
            content: article.content,
            excerpt: article.excerpt,
            imageUrl: article.imageUrl
        });
        setCurrentArticle(article);
        setEditMode(true);
        setView('write');
    };

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const categories = ['football', 'basketball', 'baseball', 'soccer', 'hockey', 'tennis', 'other'];

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-text">Loading...</div>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <header className="header">
                <div className="header-container">
                    <div className="logo" onClick={() => setView('home')}>
                        <div className="logo-icon">⚽</div>
                        <div className="logo-text">
                            <div className="logo-line1">
                                <span style={{color: 'white'}}>GOAL</span>
                                <span style={{color: '#ef4444'}}> OF</span>
                            </div>
                            <div className="logo-line2">DESTINY</div>
                        </div>
                    </div>
                    <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                        {user ? (
                            <>
                                <span style={{color: '#9ca3af'}}>Welcome, {user.username}</span>
                                {user.is_admin && (
                                    <button 
                                        onClick={() => window.location.href = '/admin-dashboard'}
                                        className="btn-secondary" 
                                        style={{padding: '0.5rem 1rem'}}
                                    >
                                        Admin
                                    </button>
                                )}
                                <button onClick={() => { resetForm(); setView('write'); }} className="btn-primary">
                                    <PlusIcon />
                                    Write Article
                                </button>
                                <button onClick={handleLogout} className="btn-secondary" style={{padding: '0.5rem 1rem'}}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <button onClick={() => { setAuthMode('login'); setShowAuthModal(true); }} className="btn-primary">
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Auth Modal */}
            {showAuthModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}>
                    <div style={{
                        background: '#1f2937',
                        padding: '2rem',
                        borderRadius: '0.5rem',
                        width: '100%',
                        maxWidth: '400px',
                        border: '1px solid #374151'
                    }}>
                        <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem'}}>
                            {authMode === 'login' ? 'Login' : 'Register'}
                        </h2>
                        <form onSubmit={authMode === 'login' ? handleLogin : handleRegister}>
                            <div className="form-group">
                                <label className="form-label">Username</label>
                                <input
                                    type="text"
                                    value={authFormData.username}
                                    onChange={(e) => setAuthFormData({...authFormData, username: e.target.value})}
                                    className="form-input"
                                    required
                                />
                            </div>
                            {authMode === 'register' && (
                                <>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            value={authFormData.email}
                                            onChange={(e) => setAuthFormData({...authFormData, email: e.target.value})}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Full Name (Optional)</label>
                                        <input
                                            type="text"
                                            value={authFormData.full_name}
                                            onChange={(e) => setAuthFormData({...authFormData, full_name: e.target.value})}
                                            className="form-input"
                                        />
                                    </div>
                                </>
                            )}
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    value={authFormData.password}
                                    onChange={(e) => setAuthFormData({...authFormData, password: e.target.value})}
                                    className="form-input"
                                    required
                                />
                            </div>
                            <div style={{display: 'flex', gap: '1rem', marginTop: '1.5rem'}}>
                                <button type="submit" className="btn-submit">
                                    {authMode === 'login' ? 'Login' : 'Register'}
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setShowAuthModal(false)} 
                                    className="btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                        <p style={{marginTop: '1rem', textAlign: 'center', color: '#9ca3af', fontSize: '0.875rem'}}>
                            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                            <button 
                                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                                style={{color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline'}}
                            >
                                {authMode === 'login' ? 'Register' : 'Login'}
                            </button>
                        </p>
                    </div>
                </div>
            )}

            {/* Home View */}
            {view === 'home' && (
                <div className="main-content">
                    <div className="search-container">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    {filteredArticles.length > 0 && (
                        <div className="featured-section">
                            <h2 className="section-title">Latest Story</h2>
                            <div className="featured-article" onClick={() => { setCurrentArticle(filteredArticles[0]); setView('read'); }}>
                                {filteredArticles[0].imageUrl && (
                                    <div className="featured-image">
                                        <img src={filteredArticles[0].imageUrl} alt={filteredArticles[0].title} />
                                    </div>
                                )}
                                <div className="featured-content">
                                    <span className={`category-badge category-${filteredArticles[0].category}`}>
                                        {filteredArticles[0].category.toUpperCase()}
                                    </span>
                                    <h3 className="featured-title">{filteredArticles[0].title}</h3>
                                    <p className="featured-excerpt">{filteredArticles[0].excerpt}</p>
                                    <div className="article-meta">
                                        <span style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                                            <UserIcon />
                                            {filteredArticles[0].author}
                                        </span>
                                        <span style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
                                            <CalendarIcon />
                                            {new Date(filteredArticles[0].timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {filteredArticles.length > 1 && (
                        <div>
                            <h2 className="section-title">All Articles</h2>
                            <div className="articles-grid">
                                {filteredArticles.slice(1).map((article) => (
                                    <div key={article.id} className="article-card" onClick={() => { setCurrentArticle(article); setView('read'); }}>
                                        {article.imageUrl && (
                                            <div className="article-image">
                                                <img src={article.imageUrl} alt={article.title} />
                                            </div>
                                        )}
                                        <div className="article-content">
                                            <span className={`category-badge category-${article.category}`}>
                                                {article.category.toUpperCase()}
                                            </span>
                                            <h3 className="article-title">{article.title}</h3>
                                            <p className="article-excerpt">{article.excerpt}</p>
                                            <div className="article-footer">
                                                <span>{article.author}</span>
                                                <span>{new Date(article.timestamp).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {filteredArticles.length === 0 && (
                        <div className="empty-state">
                            <NewspaperIcon />
                            <h3 className="empty-title">No Articles Yet</h3>
                            <p className="empty-description">Start writing your first football article!</p>
                            {user ? (
                                <button onClick={() => { resetForm(); setView('write'); }} className="btn-primary">
                                    Write Your First Article
                                </button>
                            ) : (
                                <button onClick={() => { setAuthMode('login'); setShowAuthModal(true); }} className="btn-primary">
                                    Login to Write Articles
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Write/Edit View */}
            {view === 'write' && (
                <div className="main-content">
                    <div className="form-container">
                        <button onClick={() => { resetForm(); setView('home'); }} className="back-button">
                            <ArrowLeftIcon />
                            Back to Articles
                        </button>

                        <h2 className="form-title">{editMode ? 'Edit Article' : 'Write New Article'}</h2>

                        <div>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="form-input"
                                    placeholder="Enter article title"
                                />
                            </div>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="form-select"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Author (Optional)</label>
                                    <input
                                        type="text"
                                        value={formData.author}
                                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                        className="form-input"
                                        placeholder={user ? (user.full_name || user.username) : "Your name"}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Image URL (optional)</label>
                                <input
                                    type="text"
                                    value={formData.imageUrl}
                                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                    className="form-input"
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Excerpt</label>
                                <textarea
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    rows="2"
                                    className="form-textarea"
                                    placeholder="Brief summary of the article"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Content</label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    rows="16"
                                    className="form-textarea monospace"
                                    placeholder="Write your article content here..."
                                />
                            </div>

                            <div className="form-actions">
                                <button onClick={saveArticle} className="btn-submit" disabled={saving}>
                                    {saving ? 'Saving...' : (editMode ? 'Update Article' : 'Publish Article')}
                                </button>
                                <button onClick={() => { resetForm(); setView('home'); }} className="btn-secondary">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Read View */}
            {view === 'read' && currentArticle && (
                <div className="main-content">
                    <div className="form-container">
                        <button onClick={() => setView('home')} className="back-button">
                            <ArrowLeftIcon />
                            Back to Articles
                        </button>

                        {currentArticle.imageUrl && (
                            <div className="article-header-image">
                                <img src={currentArticle.imageUrl} alt={currentArticle.title} />
                            </div>
                        )}

                        <div className="article-header">
                            <span className={`category-badge category-${currentArticle.category}`}>
                                {currentArticle.category.toUpperCase()}
                            </span>
                            <h1 className="article-main-title">{currentArticle.title}</h1>
                            <div className="article-meta-large">
                                <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                    <UserIcon />
                                    {currentArticle.author}
                                </span>
                                <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                                    <CalendarIcon />
                                    {new Date(currentArticle.timestamp).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </span>
                            </div>
                        </div>

                        <div className="article-body">
                            <p className="article-lead">{currentArticle.excerpt}</p>
                            <div className="article-text">{currentArticle.content}</div>
                        </div>

                        {user && (user.is_admin || currentArticle.userId === user.id) && (
                            <div className="article-actions">
                                <button onClick={() => startEdit(currentArticle)} className="btn-edit">
                                    <EditIcon />
                                    Edit
                                </button>
                                <button onClick={() => deleteArticle(currentArticle.id)} className="btn-delete">
                                    <TrashIcon />
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

ReactDOM.render(<GoalOfDestiny />, document.getElementById('root'));