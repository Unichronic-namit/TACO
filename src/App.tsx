import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import './App.css';

// Import page components
import HomePage from './pages/HomePage';
import Meetings from './pages/Meetings';
import NewMeeting from './pages/NewMeeting';
import Inbox from './pages/Inbox';

// Section 1 Imports
import S1Overview from './pages/section1/S1Overview';
import S1VOC from './pages/section1/S1VOC';
import S1BusinessPlan from './pages/section1/S1BusinessPlan';
import S1Benchmarking from './pages/section1/S1Benchmarking';
import S1Assumptions from './pages/section1/S1Assumptions';
import S1ReliabilityStudies from './pages/section1/S1ReliabilityStudies';
import S1QFD from './pages/section1/S1QFD';
import S1DesignGoals from './pages/section1/S1DesignGoals';
import S1QualityGoals from './pages/section1/S1QualityGoals';
import S1PreliminaryBOM from './pages/section1/S1PreliminaryBOM';
import S1ProcessFlow from './pages/section1/S1ProcessFlow';
import S1SpecialCharacteristics from './pages/section1/S1SpecialCharacteristics';
import S1AssurancePlan from './pages/section1/S1AssurancePlan';
import S1Gate1Review from './pages/section1/S1Gate1Review';

// Section 2 Imports
import S2Overview from './pages/section2/S2Overview';
import S2DFMEA from './pages/section2/S2DFMEA';
import DFMEAList from './pages/section2/dfmea/DFMEAList';
import DFMEAEditor from './pages/section2/dfmea/DFMEAEditor';
import DFMEAActionTracker from './pages/section2/dfmea/DFMEAActionTracker';
import DFMEAApproval from './pages/section2/dfmea/DFMEAApproval';
import DFMAChecklist from './pages/section2/dfma/DFMAChecklist';
import DFMAChecklistEditor from './pages/section2/dfma/DFMAChecklistEditor';
import DFMAFindingsRegister from './pages/section2/dfma/DFMAFindingsRegister';
import S2DesignVerification from './pages/section2/S2DesignVerification';
import DVPlanList from './pages/section2/dv/DVPlanList';
import DVTestCaseEditor from './pages/section2/dv/DVTestCaseEditor';
import DVCoverageMatrix from './pages/section2/dv/DVCoverageMatrix';
import S2DesignReview from './pages/section2/S2DesignReview';
import S2PrototypeControlPlan from './pages/section2/S2PrototypeControlPlan';
import S2EngineeringDrawings from './pages/section2/S2EngineeringDrawings';
import S2EngineeringSpecs from './pages/section2/S2EngineeringSpecs';
import S2MaterialSpecs from './pages/section2/S2MaterialSpecs';
import S2ChangeControl from './pages/section2/S2ChangeControl';
import S2EquipmentTooling from './pages/section2/S2EquipmentTooling';
import S2SpecialCharacteristics from './pages/section2/S2SpecialCharacteristics';
import S2GagesTesting from './pages/section2/S2GagesTesting';
import S2Gate2Review from './pages/section2/S2Gate2Review';

// Section 3 Imports
import S3Overview from './pages/section3/S3Overview';
import S3PackagingStandards from './pages/section3/S3PackagingStandards';
import S3QualitySystemReview from './pages/section3/S3QualitySystemReview';
import S3ProcessFlowChart from './pages/section3/S3ProcessFlowChart';
import S3FloorPlan from './pages/section3/S3FloorPlan';
import S3CharacteristicsMatrix from './pages/section3/S3CharacteristicsMatrix';
import S3PFMEA from './pages/section3/S3PFMEA';
import S3PreLaunchControlPlan from './pages/section3/S3PreLaunchControlPlan';
import S3ProcessInstructions from './pages/section3/S3ProcessInstructions';
import S3MSAPlan from './pages/section3/S3MSAPlan';
import S3ProcessCapability from './pages/section3/S3ProcessCapability';
import S3Gate3Review from './pages/section3/S3Gate3Review';

// Section 4 Imports
import S4Overview from './pages/section4/S4Overview';
import S4ProductionRun from './pages/section4/S4ProductionRun';
import S4MSAResults from './pages/section4/S4MSAResults';
import S4CapabilityStudies from './pages/section4/S4CapabilityStudies';
import S4PPAP from './pages/section4/S4PPAP';
import S4ValidationTesting from './pages/section4/S4ValidationTesting';
import S4PackagingEvaluation from './pages/section4/S4PackagingEvaluation';
import S4ProductionControlPlan from './pages/section4/S4ProductionControlPlan';
import S4Gate4Review from './pages/section4/S4Gate4Review';

// Section 5 Imports
import S5Overview from './pages/section5/S5Overview';
import S5ReducedVariation from './pages/section5/S5ReducedVariation';
import S5CustomerSatisfaction from './pages/section5/S5CustomerSatisfaction';
import S5DeliveryPerformance from './pages/section5/S5DeliveryPerformance';
import S5LessonsLearned from './pages/section5/S5LessonsLearned';

function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Sidebar workspaceName="TACO Manufacturing" />

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto bg-white">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/meetings" element={<Meetings />} />
            <Route path="/meetings/new" element={<NewMeeting />} />
            <Route path="/inbox" element={<Inbox />} />

            {/* Section 1 Routes */}
            <Route path="/section1/overview" element={<S1Overview />} />
            <Route path="/section1/voc" element={<S1VOC />} />
            <Route path="/section1/business-plan" element={<S1BusinessPlan />} />
            <Route path="/section1/benchmarking" element={<S1Benchmarking />} />
            <Route path="/section1/assumptions" element={<S1Assumptions />} />
            <Route path="/section1/reliability-studies" element={<S1ReliabilityStudies />} />
            <Route path="/section1/qfd" element={<S1QFD />} />
            <Route path="/section1/design-goals" element={<S1DesignGoals />} />
            <Route path="/section1/quality-goals" element={<S1QualityGoals />} />
            <Route path="/section1/preliminary-bom" element={<S1PreliminaryBOM />} />
            <Route path="/section1/process-flow" element={<S1ProcessFlow />} />
            <Route path="/section1/special-characteristics" element={<S1SpecialCharacteristics />} />
            <Route path="/section1/assurance-plan" element={<S1AssurancePlan />} />
            <Route path="/section1/gate1-review" element={<S1Gate1Review />} />

            {/* Section 2 Routes */}
            <Route path="/section2/overview" element={<S2Overview />} />
            <Route path="/section2/dfmea" element={<DFMEAList />} />
            <Route path="/section2/dfmea/:id/editor" element={<DFMEAEditor />} />
            <Route path="/section2/dfmea/:id/approval" element={<DFMEAApproval />} />
            <Route path="/section2/dfmea/actions" element={<DFMEAActionTracker />} />
            <Route path="/section2/dfma" element={<DFMAChecklist />} />
            <Route path="/section2/dfma/:id/checklist" element={<DFMAChecklistEditor />} />
            <Route path="/section2/dfma/findings" element={<DFMAFindingsRegister />} />
            <Route path="/section2/design-verification" element={<DVPlanList />} />
            <Route path="/section2/design-verification/:id/tests" element={<DVTestCaseEditor />} />
            <Route path="/section2/design-verification/:id/coverage" element={<DVCoverageMatrix />} />
            <Route path="/section2/design-verification/coverage-matrix" element={<DVCoverageMatrix />} />
            <Route path="/section2/design-review" element={<S2DesignReview />} />
            <Route path="/section2/prototype-control-plan" element={<S2PrototypeControlPlan />} />
            <Route path="/section2/engineering-drawings" element={<S2EngineeringDrawings />} />
            <Route path="/section2/engineering-specs" element={<S2EngineeringSpecs />} />
            <Route path="/section2/material-specs" element={<S2MaterialSpecs />} />
            <Route path="/section2/change-control" element={<S2ChangeControl />} />
            <Route path="/section2/equipment-tooling" element={<S2EquipmentTooling />} />
            <Route path="/section2/special-characteristics" element={<S2SpecialCharacteristics />} />
            <Route path="/section2/gages-testing" element={<S2GagesTesting />} />
            <Route path="/section2/gate2-review" element={<S2Gate2Review />} />

            {/* Section 3 Routes */}
            <Route path="/section3/overview" element={<S3Overview />} />
            <Route path="/section3/packaging-standards" element={<S3PackagingStandards />} />
            <Route path="/section3/quality-system-review" element={<S3QualitySystemReview />} />
            <Route path="/section3/process-flow-chart" element={<S3ProcessFlowChart />} />
            <Route path="/section3/floor-plan" element={<S3FloorPlan />} />
            <Route path="/section3/characteristics-matrix" element={<S3CharacteristicsMatrix />} />
            <Route path="/section3/pfmea" element={<S3PFMEA />} />
            <Route path="/section3/prelaunch-control-plan" element={<S3PreLaunchControlPlan />} />
            <Route path="/section3/process-instructions" element={<S3ProcessInstructions />} />
            <Route path="/section3/msa-plan" element={<S3MSAPlan />} />
            <Route path="/section3/process-capability" element={<S3ProcessCapability />} />
            <Route path="/section3/gate3-review" element={<S3Gate3Review />} />

            {/* Section 4 Routes */}
            <Route path="/section4/overview" element={<S4Overview />} />
            <Route path="/section4/production-run" element={<S4ProductionRun />} />
            <Route path="/section4/msa-results" element={<S4MSAResults />} />
            <Route path="/section4/capability-studies" element={<S4CapabilityStudies />} />
            <Route path="/section4/ppap" element={<S4PPAP />} />
            <Route path="/section4/validation-testing" element={<S4ValidationTesting />} />
            <Route path="/section4/packaging-evaluation" element={<S4PackagingEvaluation />} />
            <Route path="/section4/production-control-plan" element={<S4ProductionControlPlan />} />
            <Route path="/section4/gate4-review" element={<S4Gate4Review />} />

            {/* Section 5 Routes */}
            <Route path="/section5/overview" element={<S5Overview />} />
            <Route path="/section5/reduced-variation" element={<S5ReducedVariation />} />
            <Route path="/section5/customer-satisfaction" element={<S5CustomerSatisfaction />} />
            <Route path="/section5/delivery-performance" element={<S5DeliveryPerformance />} />
            <Route path="/section5/lessons-learned" element={<S5LessonsLearned />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
