import { z } from "zod";

export const subjects = ["DSA", "PM", "STATS", "CALCULUS-II", "THQ", "SE"] as const;

export const studentData = {
  "245280": "Muhammad Talha Iftikhar",
  "245281": "Muhammad Usman Ramzan",
  "245283": "Ali Hasnain Masood Gill",
  "245284": "Kashaf Noor",
  "245285": "Nafeesa Batool",
  "245286": "Talha Bilal",
  "245287": "Muhammad Luqman Riaz",
  "245288": "Sadia",
  "245289": "Hafiz Muhammad Rehan",
  "245290": "Hijab Noor",
  "245291": "Malaika Riasat",
  "245292": "Muhammad Hassan Naveed",
  "245293": "Vajeeha Ashraf",
  "245294": "Jawad Ahmad",
  "245295": "Muhammad Ubaid ur Rehman",
  "245296": "Faizan Khalid",
  "245298": "Shanza Maqbool",
  "245299": "Adan Farooq",
  "245300": "Muhammad Ahmad Khan",
  "245301": "Hafiz Muhammad Abdullah",
  "245302": "Muhammad Zarshal Ahmad",
  "245303": "Ali Haider",
  "245305": "Abdul Rehman",
  "245306": "Naima Nasir",
  "245307": "Muhammad Tayyab Ali",
  "245308": "Aima Munawar",
  "245309": "Hammad Ali",
  "245310": "Muhammad Ahsan Mushtaq",
  "245311": "Muhammad Umar",
  "245312": "Mehvish Mushtaq",
  "245313": "Muhammad Waqar Hussain",
  "245314": "Muhammad Fahad Asghar",
  "245315": "Muhammad Ahmad Latif",
  "245316": "Abdul Wali Qasim",
  "245317": "Muhammad Usman Nazeer",
  "245318": "Farman Hassan",
  "245319": "Bismillah",
  "245321": "Amina Munawar",
  "245322": "Afifa Noreen",
  "245323": "Emaan Fatima",
  "245325": "Muhammad Zain Awan",
  "245326": "Muhammad Awais Mumtaz",
  "245327": "Muhammad Rashid",
  "245328": "Muhammad Usman Jamshed",
  "245329": "Muhammad Hassan Hameed",
  "245330": "Shahid Mustafa",
  "245331": "Muhammad Haseeb",
  "245332": "Javeria Shahzad",
  "245333": "Waris Nawaz",
  "245334": "Maryam Basharat",
  "245335": "Ali Raza Shahid",
  "245336": "Areej Tariq",
  "245337": "Misbah Jamil",
  "245338": "Fatima Awais",
  "245339": "Muhammad Yaseen",
  "245340": "Malaika Bibi",
  "245341": "Muhammad Aliyan Asghar",
  "245342": "Muhammad Ahmad Zafar"
} as const;

export type Subject = typeof subjects[number];
export type RollNumber = keyof typeof studentData;

export interface Student {
  rollNo: string;
  name: string;
  registrationNo: string;
}

export interface AttendanceRecord {
  date: string;
  subject: Subject;
  attendance: Record<string, boolean>;
}

export interface ThemeSettings {
  theme: "light" | "dark";
}
