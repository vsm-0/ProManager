export interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string;
  expertise: string;
  tasks: string[];
  favoriteTools?: string[];
  automationFocus?: string;
}

export interface Gate {
  id: number;
  title: string;
  description: string;
}
