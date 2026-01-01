import { BackpackItem } from "./backpackItem";


export type UserBackpack = {
  userId: string;
  items: BackpackItem[];
  updatedAt: Date;
};
