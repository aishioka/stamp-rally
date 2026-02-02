// src/lib/types.ts

export interface StampSpot {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  hint: string;
}

export interface Rally {
  id: string;
  name: string;
  description: string;
  spots: StampSpot[];
}

export interface UserStamp {
  userId: string;
  rallyId: string;
  collectedStamps: string[]; // Array of spot IDs
}
