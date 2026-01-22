
export type ServiceType = 'Followers' | 'Likes' | 'Views' | 'Comments';

export interface ServiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  type: ServiceType;
  description: string;
  isSpecial?: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  password?: string;
  balance: number;
  profilePic?: string;
  purchasedSpecialOffers?: string[];
}

export interface Order {
  id: string;
  serviceName: string;
  quantity: number;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Canceled';
  date: string;
  price: number;
  link: string;
}
