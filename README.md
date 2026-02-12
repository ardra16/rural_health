# RuralCare Portal

A doctor-verified digital consultation platform for rural healthcare, enabling Community Health Workers (CHW/ASHA) to submit patient cases, doctors to provide medical advice asynchronously, and pharmacies to manage medicine availability.

## Features

### For Community Health Workers (CHW)
- **Dashboard**: View submitted cases and quick statistics
- **New Case Submission**: Submit patient cases with:
  - Patient information (name, age, gender, village)
  - Symptoms (checkbox-based selection)
  - Vitals (Blood pressure, temperature)
  - Optional medical reports
- **Case Management**: Track submitted cases and view doctor responses
- **Doctor Feedback**: View medical advice and prescriptions from doctors

### For Doctors
- **Case Queue**: View all pending cases requiring review
- **Case Review**: Detailed case review interface with:
  - Patient information sidebar
  - Symptoms and vitals overview
  - AI Risk Priority suggestion (Low/Medium/High)
- **Medical Decision Making**:
  - Provide medical advice via text area
  - Prescribe medicines with dosage and frequency
  - Make final decisions (Home care, Hospital visit, Emergency referral)
- **Dashboard**: Quick statistics on pending, reviewed, and emergency cases

### For Pharmacies
- **Prescription Management**: View all active prescriptions
- **Medicine Availability**: Toggle medicine availability status
- **Inventory Tracking**: Quick overview of available vs. total medicines
- **Emergency Cases**: Highlighted emergency prescriptions requiring immediate attention

## Project Structure

```
/src
├── /app
│   ├── /chw
│   │   ├── /dashboard
│   │   ├── /new-case
│   │   ├── /cases
│   │   └── /case/[id]
│   ├── /doctor
│   │   ├── /dashboard
│   │   ├── /cases
│   │   └── /case/[id]
│   ├── /pharmacy
│   │   ├── /dashboard
│   │   ├── /prescriptions
│   │   └── /prescription/[id]
│   ├── layout.tsx
│   ├── page.tsx (Home)
│   └── globals.css
├── /components
│   ├── Navigation.tsx
│   ├── StatusBadge.tsx
│   └── /ui (shadcn/ui components)
├── /lib
│   ├── AppContext.tsx (State management)
│   └── mockData.ts (Dummy data)
```

## Tech Stack

- **Frontend**: React with Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API + Hooks
- **Data**: Mock/dummy JSON data (ready for backend integration)
- **Components**: shadcn/ui

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Using the Application

1. **Home Page**: Select your role (Health Worker, Doctor, or Pharmacy)
2. **Role-Based Navigation**: Use the top navigation to switch between roles and pages
3. **Mock Data**: Pre-populated with sample cases and prescriptions
4. **Interactions**:
   - Health Workers: Submit new cases, view responses
   - Doctors: Review cases and provide feedback
   - Pharmacy: Update medicine availability

## Key Components

### AppContext.tsx
Manages application state:
- Current user role
- Patient cases list
- Case updates

### mockData.ts
Contains sample data structures:
- 4 sample patient cases
- Mock prescriptions with medicines
- Mock user profiles for each role

### Navigation Component
- Role-based navigation menu
- Quick role switcher
- Dynamic menu items based on current role

### Status & Risk Badges
- Case status: Pending, Reviewed, Emergency
- Risk levels: Low, Medium, High

## User Workflows

### CHW Workflow
1. Login to CHW Dashboard
2. Submit a new patient case
3. Fill in patient details, symptoms, and vitals
4. Case automatically gets AI risk assessment
5. View submitted cases and doctor feedback
6. Track prescription availability at pharmacy

### Doctor Workflow
1. View dashboard with pending case count
2. Go to case queue
3. Select a pending case to review
4. Review patient information and AI risk suggestion
5. Provide medical advice
6. Prescribe medications
7. Make final decision (home care, hospital visit, or emergency)
8. Submit review

### Pharmacy Workflow
1. View pharmacy dashboard
2. Check active prescriptions
3. View prescription details with medicines
4. Toggle medicine availability status
5. Save changes
6. Track inventory levels

## AI Risk Assessment

The system provides AI-suggested risk levels based on:
- **High Risk**: Chest pain, shortness of breath, or high temp + high BP
- **Medium Risk**: High temperature or high blood pressure
- **Low Risk**: All other combinations

**Important**: Doctor's final decision always overrides AI suggestion.

## Data Flow

```
CHW → Submit Case → Case Created (Pending)
                         ↓
                    Doctor Reviews
                         ↓
Doctor Decision → Case Status Updated (Reviewed/Emergency)
                         ↓
Pharmacy Manages Prescriptions
```

## Important Constraints (Followed)

✅ No video or audio consultation  
✅ No direct patient login  
✅ No AI diagnosis or auto-prescription  
✅ AI shown only as risk-priority suggestion  
✅ Doctor decision is always final  

## Future Integration Points

The application is built to easily integrate with a backend:

1. **Replace mockData** with API calls to backend
2. **Update AppContext** to fetch/sync data from server
3. **Add Authentication** for each role
4. **Implement File Upload** for medical reports
5. **Add Real-Time Notifications** for new cases
6. **Database Integration** for persistent data storage

## UI/UX Features

- **Clean, Professional Design**: Healthcare-focused aesthetic
- **Role-Based UI**: Different interfaces for each user type
- **Responsive Layout**: Works on mobile and desktop
- **Status Indicators**: Clear visual feedback with badges
- **Sidebar Sticky Elements**: Important info always visible
- **Form Validation**: Required fields and error messages
- **Confirmation States**: User feedback on successful actions

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-responsive design
- Tested on latest versions

## License

This is a hackathon project created for RuralCare Portal.

## Support

For hackathon support and questions, refer to the project documentation and code comments.
