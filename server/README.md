# KidVerse AI - Local MongoDB Backend Setup

## Step 1: Install MongoDB Locally

### Windows:
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer (choose "Install as a Service" during setup)
3. MongoDB service will start automatically

### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

## Step 2: Verify MongoDB is Running

Open a terminal and run:
```bash
mongosh
```

You should see the MongoDB shell. Type `exit` to quit.

## Step 3: Setup Backend

```bash
cd server
npm install
```

The `.env` file is already configured for local MongoDB:
```
MONGO_URI=mongodb://127.0.0.1:27017/kidverse_ai
```

## Step 4: Seed the Database

```bash
npm run seed
```

This creates:
- Admin account: `admin@kidverse.ai` / `Admin@12345`
- Parent account: `parent@family.com` / `Kidverse@123`
- Kid account: `Aarav Leo` / PIN: `1234`
- 6 bedtime stories
- 5 educational blogs
- Platform notifications

## Step 5: Start Backend Server

```bash
npm run dev
```

Server starts at: `http://localhost:5000`

## Step 6: Configure Frontend

In the project root `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

Then run frontend:
```bash
cd ..
npm run dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create new account |
| POST | /api/auth/login | Email/password login |
| POST | /api/auth/kid-login | Kid name/PIN login |
| GET | /api/auth/me | Get current user |
| PUT | /api/auth/profile | Update profile |
| POST | /api/auth/child-profile | Add child profile |
| PUT | /api/auth/child-profile/:id | Update child profile |

### Stories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/stories | Get all stories |
| GET | /api/stories/:id | Get single story |
| POST | /api/stories | Create story |
| DELETE | /api/stories/:id | Delete story |

### Blogs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/blogs | Get all blogs |
| GET | /api/blogs/:slug | Get single blog |
| POST | /api/blogs | Create blog (admin) |
| DELETE | /api/blogs/:id | Delete blog (admin) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard/metrics | Live metrics |
| GET | /api/dashboard/activity | Activity feed |
| POST | /api/dashboard/activity | Record activity |
| GET | /api/dashboard/notifications | Get notifications |
| POST | /api/dashboard/notifications | Create notification (admin) |
| GET | /api/dashboard/admin/users | All users (admin) |
