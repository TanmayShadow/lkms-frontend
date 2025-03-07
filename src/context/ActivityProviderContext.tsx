import React, { createContext, useContext, useState, ReactNode } from 'react';

// Activity types for consistent usage
export type ActivityType = 'notes' | 'test' | 'task';

interface ActivityTypeContextProps {
  activityTypes: {
    [key in ActivityType]: {
      label: string;
      color: 'primary' | 'error' | 'warning' | 'info' | 'success';
      icon: string;
    }
  };
  getActivityTypeInfo: (type: string) => {
    label: string;
    color: 'primary' | 'error' | 'warning' | 'info' | 'success';
    icon: string;
  };
}

const defaultActivityTypes = {
  notes: {
    label: 'Notes',
    color: 'primary' as const,
    icon: 'Description'
  },
  test: {
    label: 'Test',
    color: 'error' as const,
    icon: 'Quiz'
  },
  task: {
    label: 'Task',
    color: 'warning' as const,
    icon: 'Assignment'
  }
};

const ActivityTypeContext = createContext<ActivityTypeContextProps>({
  activityTypes: defaultActivityTypes,
  getActivityTypeInfo: () => defaultActivityTypes.notes
});

export const useActivityTypes = () => useContext(ActivityTypeContext);

interface ActivityTypeProviderProps {
  children: ReactNode;
}

export const ActivityTypeProvider: React.FC<ActivityTypeProviderProps> = ({ children }) => {
  const [activityTypes] = useState(defaultActivityTypes);

  const getActivityTypeInfo = (type: string) => {
    return activityTypes[type as ActivityType] || defaultActivityTypes.notes;
  };

  return (
    <ActivityTypeContext.Provider value={{ activityTypes, getActivityTypeInfo }}>
      {children}
    </ActivityTypeContext.Provider>
  );
};