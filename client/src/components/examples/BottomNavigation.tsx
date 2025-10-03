import { Router } from "wouter";
import BottomNavigation from "../BottomNavigation";

export default function BottomNavigationExample() {
  return (
    <Router>
      <div className="h-screen relative pb-16">
        <BottomNavigation />
      </div>
    </Router>
  );
}
