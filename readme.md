# Goal of Destiny

A modern web-based application for managing articles , built using Flask. "Goal of Destiny" helps users define, organize, and pursue their aspirations with an intuitive interface and robust backend features.

## Features

- **👥 User System**: Register, login, and manage user accounts
- **📱 Responsive Design**: Accessible on desktop and mobile devices
- **📊 Visualization**: Overview dashboards for goal tracking and statistics
- **🔐 Authentication**: Secure login flow and session management
- **🗂️ Template-Based UI**: Consistent and dynamic web pages using Flask templating
- **🗄️ Database Powered**: Persistent data storage with relational models

## Quick Start

### Prerequisites
- Python 3.7+
- Git

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Hasibul-Jihad/goal-of-destiny.git
   cd goal-of-destiny
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv venv

   # On Linux/Mac
   source venv/bin/activate

   # On Windows
   venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the application:**
   ```bash
   python app.py
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:5000
   ```

## Usage

### For Users
1. **Register/Login**: Create your personal account and log in
2. **Set Goals**: Define goals with descriptions and deadlines
3. **Track Progress**: Update goal status and log achievements
4. **View Dashboards**: Check progress and milestone statistics

### For Administrators *(if applicable)*
1. **User Management**: Add, remove, or manage user accounts
2. **Goal Oversight**: Review and monitor goals across users/teams
3. **Analytics**: Access system statistics and reports

## Project Structure

```
goal-of-destiny/
├── app.py                # Main Flask application
├── models.py             # Database models
├── requirements.txt      # Python dependencies
├── static/               # CSS, JS, images
├── templates/            # HTML templates for UI
├── readme.md             # Project instructions
└── .gitignore            # Version control settings
```

## Technologies Used

- **Backend**: Python, Flask
- **Frontend**: HTML5, CSS3, JavaScript
- **Database**: Flask's built-in support (expandable to SQLite, etc.)
- **Authentication**: Flask sessions, user management
- **Templating**: Flask's template engine (Jinja2)

## Database Models

- **User**: Account data and profile settings
- **Goal**: Stores goal details, statuses, deadlines, progress

## Development

### Adding New Features
1. **Database Changes**: Update `models.py`
2. **Backend Logic**: Add to `app.py`
3. **Frontend**: Modify templates in `templates/` and assets in `static/`

### Running in Development Mode
```bash
# Enable debug mode for Flask
export FLASK_ENV=development  # Linux/Mac
set FLASK_ENV=development     # Windows

python app.py
```

## Deployment

You can deploy this application to any standard Python hosting environment supporting Flask, such as Heroku, DigitalOcean, or similar platforms.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## Contact

For questions or support, please open an issue on GitHub.

---

**⭐ If you found this project helpful, please give it a star on GitHub!**

