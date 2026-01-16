import { useState } from 'react';
import { Home, Settings, LogOut, ChevronDown, ChevronRight, ChevronLeft, ClipboardList, Wrench, Cog, CheckCircle, BarChart, Mic, Inbox } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const Sidebar = () => {
  // Section 1 state
  const [isPlanDefineExpanded, setIsPlanDefineExpanded] = useState(true);
  const [isInputExpanded, setIsInputExpanded] = useState(true);
  const [isOutputExpanded, setIsOutputExpanded] = useState(true);

  // Section 2 state
  const [isProductDesignExpanded, setIsProductDesignExpanded] = useState(false);

  // Section 3 state
  const [isProcessDesignExpanded, setIsProcessDesignExpanded] = useState(false);

  // Section 4 state
  const [isValidationExpanded, setIsValidationExpanded] = useState(false);

  // Section 5 state
  const [isFeedbackExpanded, setIsFeedbackExpanded] = useState(false);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();

  const inputItems = [
    { id: 's1-01', label: 'S1-01 Voice of Customer (VOC)', path: '/section1/voc' },
    { id: 's1-02', label: 'S1-02 Business & Marketing Plan', path: '/section1/business-plan' },
    { id: 's1-03', label: 'S1-03 Benchmarking', path: '/section1/benchmarking' },
    { id: 's1-04', label: 'S1-04 Assumptions & Constraints', path: '/section1/assumptions' },
    { id: 's1-05', label: 'S1-05 Reliability Studies', path: '/section1/reliability-studies' },
    { id: 's1-06', label: 'S1-06 QFD (House of Quality)', path: '/section1/qfd' },
  ];

  const outputItems = [
    { id: 's1-07', label: 'S1-07 Design Goals', path: '/section1/design-goals' },
    { id: 's1-08', label: 'S1-08 Reliability & Quality Goals', path: '/section1/quality-goals' },
    { id: 's1-09', label: 'S1-09 Preliminary BOM', path: '/section1/preliminary-bom' },
    { id: 's1-10', label: 'S1-10 Preliminary Process Flow', path: '/section1/process-flow' },
    { id: 's1-11', label: 'S1-11 Preliminary Special Characteristics', path: '/section1/special-characteristics' },
    { id: 's1-12', label: 'S1-12 Product Assurance Plan', path: '/section1/assurance-plan' },
    { id: 's1-13', label: 'S1-13 Gate 1 Review & Approvals', path: '/section1/gate1-review' },
  ];

  // Section 2: Product Design and Development
  const section2Items = [
    { id: 's2-01', label: 'S2-01 Design FMEA (DFMEA)', path: '/section2/dfmea' },
    { id: 's2-02', label: 'S2-02 Design for Manufacturing & Assembly', path: '/section2/dfma' },
    { id: 's2-03', label: 'S2-03 Design Verification', path: '/section2/design-verification' },
    { id: 's2-04', label: 'S2-04 Design Review', path: '/section2/design-review' },
    { id: 's2-05', label: 'S2-05 Prototype Control Plan', path: '/section2/prototype-control-plan' },
    { id: 's2-06', label: 'S2-06 Engineering Drawings (CAD Master)', path: '/section2/engineering-drawings' },
    { id: 's2-07', label: 'S2-07 Engineering Specifications', path: '/section2/engineering-specs' },
    { id: 's2-08', label: 'S2-08 Material Specifications', path: '/section2/material-specs' },
    { id: 's2-09', label: 'S2-09 Change Control for Drawings', path: '/section2/change-control' },
    { id: 's2-10', label: 'S2-10 Equipment, Tooling & Facilities', path: '/section2/equipment-tooling' },
    { id: 's2-11', label: 'S2-11 Special Characteristics', path: '/section2/special-characteristics' },
    { id: 's2-12', label: 'S2-12 Gages / Testing Equipment', path: '/section2/gages-testing' },
    { id: 's2-13', label: 'S2-13 Team Feasibility & Gate 2', path: '/section2/gate2-review' },
  ];

  // Section 3: Process Design and Development
  const section3Items = [
    { id: 's3-01', label: 'S3-01 Packaging Standards', path: '/section3/packaging-standards' },
    { id: 's3-02', label: 'S3-02 Quality System Review', path: '/section3/quality-system-review' },
    { id: 's3-03', label: 'S3-03 Process Flow Chart', path: '/section3/process-flow-chart' },
    { id: 's3-04', label: 'S3-04 Floor Plan Layout', path: '/section3/floor-plan' },
    { id: 's3-05', label: 'S3-05 Characteristics Matrix', path: '/section3/characteristics-matrix' },
    { id: 's3-06', label: 'S3-06 Process FMEA (PFMEA)', path: '/section3/pfmea' },
    { id: 's3-07', label: 'S3-07 Pre-Launch Control Plan', path: '/section3/prelaunch-control-plan' },
    { id: 's3-08', label: 'S3-08 Process Instructions', path: '/section3/process-instructions' },
    { id: 's3-09', label: 'S3-09 MSA Plan', path: '/section3/msa-plan' },
    { id: 's3-10', label: 'S3-10 Preliminary Process Capability', path: '/section3/process-capability' },
    { id: 's3-11', label: 'S3-11 Gateway 3 Approval', path: '/section3/gate3-review' },
  ];

  // Section 4: Product and Process Validation
  const section4Items = [
    { id: 's4-01', label: 'S4-01 Significant Production Run', path: '/section4/production-run' },
    { id: 's4-02', label: 'S4-02 MSA Results', path: '/section4/msa-results' },
    { id: 's4-03', label: 'S4-03 Process Capability Studies', path: '/section4/capability-studies' },
    { id: 's4-04', label: 'S4-04 PPAP (Production Part Approval)', path: '/section4/ppap' },
    { id: 's4-05', label: 'S4-05 Production Validation Testing', path: '/section4/validation-testing' },
    { id: 's4-06', label: 'S4-06 Packaging Evaluation', path: '/section4/packaging-evaluation' },
    { id: 's4-07', label: 'S4-07 Production Control Plan', path: '/section4/production-control-plan' },
    { id: 's4-08', label: 'S4-08 Quality Sign-Off & Gate 4', path: '/section4/gate4-review' },
  ];

  // Section 5: Feedback Assessment and Corrective Action
  const section5Items = [
    { id: 's5-01', label: 'S5-01 Reduced Variation', path: '/section5/reduced-variation' },
    { id: 's5-02', label: 'S5-02 Improved Customer Satisfaction', path: '/section5/customer-satisfaction' },
    { id: 's5-03', label: 'S5-03 Improved Delivery Performance', path: '/section5/delivery-performance' },
    { id: 's5-04', label: 'S5-04 Lessons Learned', path: '/section5/lessons-learned' },
  ];

  return (
    <div className={clsx(
      'h-screen bg-sidebar-bg flex flex-col border-r border-gray-200 overflow-y-auto transition-all duration-300',
      isSidebarCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* User Profile */}
      <div className="px-3 py-3 border-b border-gray-200/50 flex-shrink-0">
        {!isSidebarCollapsed ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-2 py-1.5 flex-1">
              <div className="w-7 h-7 rounded bg-blue-500 flex items-center justify-center text-white text-xs font-semibold">
                AD
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-sidebar-text">Admin User</div>
                <div className="text-xs text-sidebar-text-secondary">Manufacturing</div>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="p-1.5 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
              title="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="w-full flex items-center justify-center"
            title="Expand sidebar"
          >
            <div className="w-7 h-7 rounded bg-blue-500 flex items-center justify-center text-white text-xs font-semibold">
              AD
            </div>
          </button>
        )}
      </div>

      {/* Main Menu */}
      <div className="px-2 py-2 border-b border-gray-200/50 flex-shrink-0">
        <SidebarItem
          icon={<Home className="w-4 h-4" />}
          label="Home"
          to="/"
          isActive={location.pathname === '/'}
          isCollapsed={isSidebarCollapsed}
          onExpand={() => setIsSidebarCollapsed(false)}
        />
        <SidebarItem
          icon={<Mic className="w-4 h-4" />}
          label="Meetings"
          to="/meetings"
          isActive={location.pathname === '/meetings' || location.pathname.startsWith('/meetings/')}
          isCollapsed={isSidebarCollapsed}
          onExpand={() => setIsSidebarCollapsed(false)}
        />
        <SidebarItem
          icon={<Inbox className="w-4 h-4" />}
          label="Inbox"
          to="/inbox"
          isActive={location.pathname === '/inbox'}
          isCollapsed={isSidebarCollapsed}
          onExpand={() => setIsSidebarCollapsed(false)}
        />
      </div>

      {/* Section 1: Plan & Define */}
      <div className="flex-1 px-2 py-2 overflow-y-auto">
        {!isSidebarCollapsed && (
          <div className="mb-2 px-2">
            <span className="text-xs font-semibold text-sidebar-text-secondary uppercase tracking-wide">
              Section
            </span>
          </div>
        )}

        {/* Plan & Define Parent */}
        {isSidebarCollapsed ? (
          <Link
            to="/section1/overview"
            onClick={() => setIsSidebarCollapsed(false)}
            className={clsx(
              'w-full flex items-center justify-center px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
              location.pathname === '/section1/overview' && 'bg-sidebar-active font-medium'
            )}
            title="Plan & Define"
          >
            <ClipboardList className="w-4 h-4 text-orange-500" />
          </Link>
        ) : (
          <div className="flex items-center gap-1">
            <Link
              to="/section1/overview"
              className={clsx(
                'flex-1 flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
                location.pathname === '/section1/overview' && 'bg-sidebar-active font-medium'
              )}
            >
              <ClipboardList className="w-4 h-4 text-orange-500" />
              <span className="font-medium">Plan & Define</span>
            </Link>
            <button
              onClick={() => setIsPlanDefineExpanded(!isPlanDefineExpanded)}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
            >
              {isPlanDefineExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          </div>
        )}

        {/* Nested Section 1 Items */}
        {isPlanDefineExpanded && !isSidebarCollapsed && (
          <div className="ml-3 mt-1 space-y-0.5">
            {/* Input Sub-section */}
            <button
              onClick={() => setIsInputExpanded(!isInputExpanded)}
              className="w-full flex items-center gap-2 px-2 py-1 rounded text-xs transition-colors hover:bg-sidebar-hover text-sidebar-text mt-2"
            >
              {isInputExpanded ? (
                <ChevronDown className="w-3 h-3 text-sidebar-text-secondary" />
              ) : (
                <ChevronRight className="w-3 h-3 text-sidebar-text-secondary" />
              )}
              <span className="font-medium text-sidebar-text-secondary">Input</span>
            </button>

            {isInputExpanded && (
              <div className="ml-3 space-y-0.5">
                {inputItems.map((item) => (
                  <SidebarItem
                    key={item.id}
                    label={item.label}
                    to={item.path}
                    isActive={location.pathname === item.path}
                    isNested
                    onExpand={() => setIsSidebarCollapsed(false)}
                  />
                ))}
              </div>
            )}

            {/* Output Sub-section */}
            <button
              onClick={() => setIsOutputExpanded(!isOutputExpanded)}
              className="w-full flex items-center gap-2 px-2 py-1 rounded text-xs transition-colors hover:bg-sidebar-hover text-sidebar-text mt-2"
            >
              {isOutputExpanded ? (
                <ChevronDown className="w-3 h-3 text-sidebar-text-secondary" />
              ) : (
                <ChevronRight className="w-3 h-3 text-sidebar-text-secondary" />
              )}
              <span className="font-medium text-sidebar-text-secondary">Output</span>
            </button>

            {isOutputExpanded && (
              <div className="ml-3 space-y-0.5">
                {outputItems.map((item) => (
                  <SidebarItem
                    key={item.id}
                    label={item.label}
                    to={item.path}
                    isActive={location.pathname === item.path}
                    isNested
                    onExpand={() => setIsSidebarCollapsed(false)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Section 2: Product Design and Development */}
        {!isSidebarCollapsed ? (
          <div className="flex items-center gap-1 mt-4">
            <Link
              to="/section2/overview"
              className={clsx(
                'flex-1 flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
                location.pathname === '/section2/overview' && 'bg-sidebar-active font-medium'
              )}
            >
              <Wrench className="w-4 h-4 text-blue-500" />
              <span className="font-medium">Product Design</span>
            </Link>
            <button
              onClick={() => setIsProductDesignExpanded(!isProductDesignExpanded)}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
            >
              {isProductDesignExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          </div>
        ) : (
          <Link
            to="/section2/overview"
            onClick={() => setIsSidebarCollapsed(false)}
            className={clsx(
              'w-full flex items-center justify-center px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text mt-4',
              location.pathname === '/section2/overview' && 'bg-sidebar-active font-medium'
            )}
            title="Product Design"
          >
            <Wrench className="w-4 h-4 text-blue-500" />
          </Link>
        )}

        {isProductDesignExpanded && !isSidebarCollapsed && (
          <div className="ml-3 mt-1 space-y-0.5">
            {section2Items.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                to={item.path}
                isActive={location.pathname === item.path}
                isNested
                onExpand={() => setIsSidebarCollapsed(false)}
              />
            ))}
          </div>
        )}

        {/* Section 3: Process Design and Development */}
        {!isSidebarCollapsed ? (
          <div className="flex items-center gap-1 mt-4">
            <Link
              to="/section3/overview"
              className={clsx(
                'flex-1 flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
                location.pathname === '/section3/overview' && 'bg-sidebar-active font-medium'
              )}
            >
              <Cog className="w-4 h-4 text-purple-500" />
              <span className="font-medium">Process Design</span>
            </Link>
            <button
              onClick={() => setIsProcessDesignExpanded(!isProcessDesignExpanded)}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
            >
              {isProcessDesignExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          </div>
        ) : (
          <Link
            to="/section3/overview"
            onClick={() => setIsSidebarCollapsed(false)}
            className={clsx(
              'w-full flex items-center justify-center px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text mt-4',
              location.pathname === '/section3/overview' && 'bg-sidebar-active font-medium'
            )}
            title="Process Design"
          >
            <Cog className="w-4 h-4 text-purple-500" />
          </Link>
        )}

        {isProcessDesignExpanded && !isSidebarCollapsed && (
          <div className="ml-3 mt-1 space-y-0.5">
            {section3Items.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                to={item.path}
                isActive={location.pathname === item.path}
                isNested
                onExpand={() => setIsSidebarCollapsed(false)}
              />
            ))}
          </div>
        )}

        {/* Section 4: Product and Process Validation */}
        {!isSidebarCollapsed ? (
          <div className="flex items-center gap-1 mt-4">
            <Link
              to="/section4/overview"
              className={clsx(
                'flex-1 flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
                location.pathname === '/section4/overview' && 'bg-sidebar-active font-medium'
              )}
            >
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="font-medium">Validation</span>
            </Link>
            <button
              onClick={() => setIsValidationExpanded(!isValidationExpanded)}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
            >
              {isValidationExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          </div>
        ) : (
          <Link
            to="/section4/overview"
            onClick={() => setIsSidebarCollapsed(false)}
            className={clsx(
              'w-full flex items-center justify-center px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text mt-4',
              location.pathname === '/section4/overview' && 'bg-sidebar-active font-medium'
            )}
            title="Validation"
          >
            <CheckCircle className="w-4 h-4 text-green-500" />
          </Link>
        )}

        {isValidationExpanded && !isSidebarCollapsed && (
          <div className="ml-3 mt-1 space-y-0.5">
            {section4Items.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                to={item.path}
                isActive={location.pathname === item.path}
                isNested
                onExpand={() => setIsSidebarCollapsed(false)}
              />
            ))}
          </div>
        )}

        {/* Section 5: Feedback Assessment and Corrective Action */}
        {!isSidebarCollapsed ? (
          <div className="flex items-center gap-1 mt-4">
            <Link
              to="/section5/overview"
              className={clsx(
                'flex-1 flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text',
                location.pathname === '/section5/overview' && 'bg-sidebar-active font-medium'
              )}
            >
              <BarChart className="w-4 h-4 text-teal-500" />
              <span className="font-medium">Feedback & Action</span>
            </Link>
            <button
              onClick={() => setIsFeedbackExpanded(!isFeedbackExpanded)}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors text-sidebar-text-secondary"
            >
              {isFeedbackExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          </div>
        ) : (
          <Link
            to="/section5/overview"
            onClick={() => setIsSidebarCollapsed(false)}
            className={clsx(
              'w-full flex items-center justify-center px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-sidebar-text mt-4',
              location.pathname === '/section5/overview' && 'bg-sidebar-active font-medium'
            )}
            title="Feedback & Action"
          >
            <BarChart className="w-4 h-4 text-teal-500" />
          </Link>
        )}

        {isFeedbackExpanded && !isSidebarCollapsed && (
          <div className="ml-3 mt-1 space-y-0.5">
            {section5Items.map((item) => (
              <SidebarItem
                key={item.id}
                label={item.label}
                to={item.path}
                isActive={location.pathname === item.path}
                isNested
                onExpand={() => setIsSidebarCollapsed(false)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="px-2 py-2 border-t border-gray-200/50 flex-shrink-0">
        <SidebarItem
          icon={<Settings className="w-4 h-4" />}
          label="Settings"
          to="/settings"
          isActive={location.pathname === '/settings'}
          isCollapsed={isSidebarCollapsed}
          onExpand={() => setIsSidebarCollapsed(false)}
        />
        <button
          className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5 hover:bg-sidebar-hover text-red-500"
          title={isSidebarCollapsed ? 'Logout' : ''}
        >
          <LogOut className="w-4 h-4" />
          {!isSidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

interface SidebarItemProps {
  icon?: React.ReactNode;
  label: string;
  to: string;
  isActive?: boolean;
  isNested?: boolean;
  textColor?: string;
  isCollapsed?: boolean;
  onExpand?: () => void;
}

const SidebarItem = ({ icon, label, to, isActive = false, isNested = false, textColor, isCollapsed = false, onExpand }: SidebarItemProps) => {
  return (
    <Link
      to={to}
      onClick={() => isCollapsed && onExpand?.()}
      className={clsx(
        'w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors mb-0.5',
        isActive
          ? 'bg-sidebar-active text-sidebar-text font-medium'
          : 'hover:bg-sidebar-hover text-sidebar-text',
        isNested && 'text-xs pl-3',
        isCollapsed && 'justify-center'
      )}
      title={isCollapsed ? label : ''}
    >
      {icon && <span className={textColor || 'text-sidebar-text-secondary'}>{icon}</span>}
      {!isCollapsed && <span className={clsx(textColor || '', 'truncate')}>{label}</span>}
    </Link>
  );
};

export default Sidebar;
