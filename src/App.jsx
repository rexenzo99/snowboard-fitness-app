import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { CheckCircle, Circle, ChevronLeft, ChevronRight, Mountain, Dumbbell, Activity, Calendar, TrendingUp } from 'lucide-react';

// 6-Week Snowboard Fitness Training Program
const trainingProgram = {
  1: {
    name: "Foundation Week 1",
    focus: "Building base fitness & leg strength",
    days: {
      monday: {
        title: "Lower Body Strength",
        exercises: [
          { name: "Bodyweight Squats", sets: 3, reps: 15, notes: "Focus on depth" },
          { name: "Walking Lunges", sets: 3, reps: 12, notes: "Each leg" },
          { name: "Calf Raises", sets: 3, reps: 20, notes: "Slow and controlled" },
          { name: "Wall Sit", sets: 3, reps: "45 sec", notes: "Hold position" }
        ]
      },
      tuesday: {
        title: "Cardio & Core",
        exercises: [
          { name: "Brisk Walking/Light Jog", sets: 1, reps: "20 min", notes: "Moderate pace" },
          { name: "Plank", sets: 3, reps: "30 sec", notes: "Keep back straight" },
          { name: "Bicycle Crunches", sets: 3, reps: 15, notes: "Each side" },
          { name: "Bird Dogs", sets: 3, reps: 10, notes: "Each side" }
        ]
      },
      wednesday: { title: "Rest Day", exercises: [{ name: "Light stretching or walking", sets: 1, reps: "15 min", notes: "Recovery focus" }] },
      thursday: {
        title: "Balance & Stability",
        exercises: [
          { name: "Single Leg Balance", sets: 3, reps: "30 sec", notes: "Each leg, eyes open" },
          { name: "Lateral Leg Raises", sets: 3, reps: 12, notes: "Each leg" },
          { name: "Hip Circles", sets: 2, reps: 10, notes: "Each direction" },
          { name: "Glute Bridges", sets: 3, reps: 15, notes: "Squeeze at top" }
        ]
      },
      friday: {
        title: "Full Body Circuit",
        exercises: [
          { name: "Jumping Jacks", sets: 3, reps: 20, notes: "Warm up" },
          { name: "Push-ups", sets: 3, reps: 10, notes: "Modify if needed" },
          { name: "Squat to Calf Raise", sets: 3, reps: 12, notes: "Fluid motion" },
          { name: "Mountain Climbers", sets: 3, reps: 20, notes: "Total reps" }
        ]
      },
      saturday: {
        title: "Active Recovery",
        exercises: [
          { name: "Yoga/Stretching", sets: 1, reps: "30 min", notes: "Focus on legs & hips" },
          { name: "Foam Rolling", sets: 1, reps: "10 min", notes: "Quads, hamstrings, calves" }
        ]
      },
      sunday: { title: "Rest Day", exercises: [{ name: "Complete rest", sets: 1, reps: "-", notes: "Recover fully" }] }
    }
  },
  2: {
    name: "Foundation Week 2",
    focus: "Increasing endurance & core stability",
    days: {
      monday: {
        title: "Lower Body Strength",
        exercises: [
          { name: "Bodyweight Squats", sets: 3, reps: 20, notes: "Deeper than week 1" },
          { name: "Reverse Lunges", sets: 3, reps: 12, notes: "Each leg" },
          { name: "Sumo Squats", sets: 3, reps: 15, notes: "Wide stance" },
          { name: "Wall Sit", sets: 3, reps: "60 sec", notes: "Increased time" }
        ]
      },
      tuesday: {
        title: "Cardio & Core",
        exercises: [
          { name: "Jogging", sets: 1, reps: "25 min", notes: "Steady pace" },
          { name: "Plank", sets: 3, reps: "45 sec", notes: "Engage core" },
          { name: "Russian Twists", sets: 3, reps: 20, notes: "Total reps" },
          { name: "Dead Bug", sets: 3, reps: 10, notes: "Each side" }
        ]
      },
      wednesday: { title: "Rest Day", exercises: [{ name: "Light stretching or walking", sets: 1, reps: "15 min", notes: "Recovery focus" }] },
      thursday: {
        title: "Balance & Agility",
        exercises: [
          { name: "Single Leg Balance", sets: 3, reps: "45 sec", notes: "Each leg, eyes closed" },
          { name: "Lateral Shuffles", sets: 3, reps: "30 sec", notes: "Quick feet" },
          { name: "Single Leg Deadlift", sets: 3, reps: 10, notes: "Each leg, bodyweight" },
          { name: "Clamshells", sets: 3, reps: 15, notes: "Each side" }
        ]
      },
      friday: {
        title: "Full Body Circuit",
        exercises: [
          { name: "Burpees (modified)", sets: 3, reps: 8, notes: "Step back version" },
          { name: "Push-ups", sets: 3, reps: 12, notes: "Full range" },
          { name: "Jump Squats", sets: 3, reps: 10, notes: "Soft landing" },
          { name: "Plank to Downward Dog", sets: 3, reps: 8, notes: "Controlled movement" }
        ]
      },
      saturday: {
        title: "Active Recovery",
        exercises: [
          { name: "Hiking or Cycling", sets: 1, reps: "45 min", notes: "Low intensity" },
          { name: "Stretching", sets: 1, reps: "15 min", notes: "Full body" }
        ]
      },
      sunday: { title: "Rest Day", exercises: [{ name: "Complete rest", sets: 1, reps: "-", notes: "Recover fully" }] }
    }
  },
  3: {
    name: "Build Week 3",
    focus: "Power development & lateral movement",
    days: {
      monday: {
        title: "Leg Power",
        exercises: [
          { name: "Goblet Squats", sets: 4, reps: 12, notes: "Use weight if available" },
          { name: "Box Jumps (or Step-ups)", sets: 3, reps: 10, notes: "Explosive up" },
          { name: "Bulgarian Split Squats", sets: 3, reps: 10, notes: "Each leg" },
          { name: "Calf Raises", sets: 3, reps: 25, notes: "Single leg if possible" }
        ]
      },
      tuesday: {
        title: "Cardio Intervals",
        exercises: [
          { name: "Interval Running", sets: 8, reps: "30 sec sprint/60 sec walk", notes: "High intensity" },
          { name: "Side Plank", sets: 3, reps: "30 sec", notes: "Each side" },
          { name: "V-Ups", sets: 3, reps: 12, notes: "Modify if needed" },
          { name: "Hollow Body Hold", sets: 3, reps: "20 sec", notes: "Core engaged" }
        ]
      },
      wednesday: { title: "Active Recovery", exercises: [{ name: "Light yoga or swimming", sets: 1, reps: "30 min", notes: "Low intensity" }] },
      thursday: {
        title: "Lateral & Rotational",
        exercises: [
          { name: "Lateral Bounds", sets: 3, reps: 10, notes: "Each side, stick landing" },
          { name: "Skater Jumps", sets: 3, reps: 12, notes: "Total reps" },
          { name: "Rotational Lunges", sets: 3, reps: 10, notes: "Each side" },
          { name: "Single Leg Hops", sets: 3, reps: 8, notes: "Each leg" }
        ]
      },
      friday: {
        title: "Strength Endurance",
        exercises: [
          { name: "Squat Hold Pulses", sets: 3, reps: 20, notes: "Stay low" },
          { name: "Walking Lunges", sets: 3, reps: 20, notes: "Total steps" },
          { name: "Push-up to Side Plank", sets: 3, reps: 8, notes: "Alternate sides" },
          { name: "Burpees", sets: 3, reps: 10, notes: "Full version" }
        ]
      },
      saturday: {
        title: "Endurance",
        exercises: [
          { name: "Long Hike or Bike", sets: 1, reps: "60 min", notes: "Moderate intensity" },
          { name: "Stretching", sets: 1, reps: "15 min", notes: "Focus on hips" }
        ]
      },
      sunday: { title: "Rest Day", exercises: [{ name: "Complete rest", sets: 1, reps: "-", notes: "Recover fully" }] }
    }
  },
  4: {
    name: "Build Week 4",
    focus: "Plyometrics & core power",
    days: {
      monday: {
        title: "Explosive Leg Power",
        exercises: [
          { name: "Jump Squats", sets: 4, reps: 12, notes: "Maximum height" },
          { name: "Tuck Jumps", sets: 3, reps: 8, notes: "Knees to chest" },
          { name: "Single Leg Box Jumps", sets: 3, reps: 6, notes: "Each leg" },
          { name: "Pistol Squat Progression", sets: 3, reps: 5, notes: "Each leg, use support" }
        ]
      },
      tuesday: {
        title: "HIIT & Core",
        exercises: [
          { name: "Tabata Intervals", sets: 8, reps: "20 sec on/10 sec off", notes: "All-out effort" },
          { name: "Plank with Leg Lift", sets: 3, reps: 10, notes: "Each leg" },
          { name: "Medicine Ball Rotations", sets: 3, reps: 15, notes: "Or weighted twists" },
          { name: "Ab Rollouts", sets: 3, reps: 10, notes: "Or walkouts" }
        ]
      },
      wednesday: { title: "Active Recovery", exercises: [{ name: "Foam rolling & mobility", sets: 1, reps: "30 min", notes: "Focus on tight areas" }] },
      thursday: {
        title: "Snowboard Specific",
        exercises: [
          { name: "180 Jump Turns", sets: 3, reps: 10, notes: "Simulate board rotation" },
          { name: "Lateral Hops Over Line", sets: 3, reps: 20, notes: "Quick feet" },
          { name: "Squat to Rotation Jump", sets: 3, reps: 8, notes: "Each direction" },
          { name: "Balance Board Work", sets: 3, reps: "60 sec", notes: "Or single leg balance" }
        ]
      },
      friday: {
        title: "Leg Burnout",
        exercises: [
          { name: "100 Squats Challenge", sets: 1, reps: 100, notes: "Break as needed" },
          { name: "Lunge Matrix", sets: 2, reps: 8, notes: "Forward, side, reverse each leg" },
          { name: "Wall Sit", sets: 2, reps: "90 sec", notes: "Mental toughness" },
          { name: "Calf Raises", sets: 3, reps: 30, notes: "Feel the burn" }
        ]
      },
      saturday: {
        title: "Adventure Day",
        exercises: [
          { name: "Hiking with Elevation", sets: 1, reps: "90 min", notes: "Find hills!" },
          { name: "Dynamic Stretching", sets: 1, reps: "15 min", notes: "Post-activity" }
        ]
      },
      sunday: { title: "Rest Day", exercises: [{ name: "Complete rest", sets: 1, reps: "-", notes: "Big week ahead" }] }
    }
  },
  5: {
    name: "Peak Week 5",
    focus: "Sport-specific power & endurance",
    days: {
      monday: {
        title: "Max Power",
        exercises: [
          { name: "Depth Jumps", sets: 4, reps: 6, notes: "Step off, explode up" },
          { name: "Broad Jumps", sets: 4, reps: 8, notes: "Maximum distance" },
          { name: "Split Squat Jumps", sets: 3, reps: 10, notes: "Alternate legs" },
          { name: "Single Leg Power Hops", sets: 3, reps: 8, notes: "Each leg" }
        ]
      },
      tuesday: {
        title: "Conditioning",
        exercises: [
          { name: "Sprint Intervals", sets: 10, reps: "20 sec sprint/40 sec rest", notes: "90% effort" },
          { name: "Mountain Climbers", sets: 4, reps: 30, notes: "Fast pace" },
          { name: "Plank Variations Circuit", sets: 3, reps: "60 sec total", notes: "Switch every 15 sec" },
          { name: "Hanging Leg Raises", sets: 3, reps: 10, notes: "Or lying version" }
        ]
      },
      wednesday: { title: "Active Recovery", exercises: [{ name: "Swimming or light cycling", sets: 1, reps: "30 min", notes: "Keep moving" }] },
      thursday: {
        title: "Board Simulation",
        exercises: [
          { name: "Snowboard Stance Squats", sets: 4, reps: 15, notes: "Angled stance" },
          { name: "Rotational Jumps", sets: 4, reps: 10, notes: "180s and 360s" },
          { name: "Edge-to-Edge Hops", sets: 3, reps: 20, notes: "Simulate toe/heel edges" },
          { name: "Riding Stance Hold", sets: 3, reps: "60 sec", notes: "Low position" }
        ]
      },
      friday: {
        title: "Endurance Challenge",
        exercises: [
          { name: "Leg Blaster Circuit", sets: 3, reps: "Full circuit", notes: "20 squats, 20 lunges, 20 jumps" },
          { name: "Core Finisher", sets: 2, reps: "3 min", notes: "Continuous ab work" },
          { name: "Burpee Challenge", sets: 1, reps: 50, notes: "Time yourself" }
        ]
      },
      saturday: {
        title: "Long Endurance",
        exercises: [
          { name: "Trail Run or Hike", sets: 1, reps: "2 hours", notes: "Simulate mountain time" },
          { name: "Stretching", sets: 1, reps: "20 min", notes: "Full recovery routine" }
        ]
      },
      sunday: { title: "Rest Day", exercises: [{ name: "Complete rest", sets: 1, reps: "-", notes: "Final week coming" }] }
    }
  },
  6: {
    name: "Taper Week 6",
    focus: "Maintain fitness, reduce volume, peak freshness",
    days: {
      monday: {
        title: "Maintenance Power",
        exercises: [
          { name: "Jump Squats", sets: 3, reps: 8, notes: "Quality over quantity" },
          { name: "Box Jumps", sets: 3, reps: 6, notes: "Explosive" },
          { name: "Lateral Bounds", sets: 3, reps: 6, notes: "Each side" },
          { name: "Light Stretching", sets: 1, reps: "10 min", notes: "Stay loose" }
        ]
      },
      tuesday: {
        title: "Light Cardio",
        exercises: [
          { name: "Easy Jog", sets: 1, reps: "20 min", notes: "Conversational pace" },
          { name: "Core Activation", sets: 2, reps: "30 sec each", notes: "Plank, side plank, bird dog" },
          { name: "Mobility Work", sets: 1, reps: "15 min", notes: "Hips and ankles" }
        ]
      },
      wednesday: { title: "Rest Day", exercises: [{ name: "Complete rest or light walk", sets: 1, reps: "20 min", notes: "Stay fresh" }] },
      thursday: {
        title: "Movement Prep",
        exercises: [
          { name: "Snowboard Stance Practice", sets: 3, reps: "60 sec", notes: "Feel the position" },
          { name: "Light Rotational Jumps", sets: 2, reps: 6, notes: "Easy effort" },
          { name: "Balance Work", sets: 3, reps: "45 sec", notes: "Single leg" },
          { name: "Dynamic Stretching", sets: 1, reps: "15 min", notes: "Full body" }
        ]
      },
      friday: {
        title: "Pre-Trip Activation",
        exercises: [
          { name: "Light Squats", sets: 2, reps: 15, notes: "Wake up legs" },
          { name: "Jumping Jacks", sets: 2, reps: 20, notes: "Get blood flowing" },
          { name: "Hip Openers", sets: 1, reps: "10 min", notes: "Mobility focus" },
          { name: "Foam Rolling", sets: 1, reps: "15 min", notes: "Full body" }
        ]
      },
      saturday: {
        title: "Rest & Prepare",
        exercises: [
          { name: "Light stretching only", sets: 1, reps: "15 min", notes: "Stay loose" },
          { name: "Pack gear & hydrate", sets: 1, reps: "-", notes: "Mental prep!" }
        ]
      },
      sunday: { title: "HIT THE SLOPES! 🏂", exercises: [{ name: "GO SNOWBOARDING!", sets: 1, reps: "All day", notes: "You're ready!" }] }
    }
  }
};

const dayOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const dayLabels = { monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed', thursday: 'Thu', friday: 'Fri', saturday: 'Sat', sunday: 'Sun' };

export default function SnowboardFitnessApp() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [completedWorkouts, setCompletedWorkouts] = useState(() => {
    const saved = {};
    for (let w = 1; w <= 6; w++) {
      saved[w] = {};
      dayOrder.forEach(day => { saved[w][day] = { completed: false, exercises: {} }; });
    }
    return saved;
  });
  const [selectedDay, setSelectedDay] = useState('monday');
  const [view, setView] = useState('schedule');

  const weekData = trainingProgram[currentWeek];
  const dayData = weekData.days[selectedDay];

  const toggleExercise = (exerciseIndex) => {
    setCompletedWorkouts(prev => {
      const newState = { ...prev };
      const dayState = { ...newState[currentWeek][selectedDay] };
      dayState.exercises = { ...dayState.exercises };
      dayState.exercises[exerciseIndex] = !dayState.exercises[exerciseIndex];

      const allComplete = dayData.exercises.every((_, idx) => dayState.exercises[idx]);
      dayState.completed = allComplete;

      newState[currentWeek] = { ...newState[currentWeek], [selectedDay]: dayState };
      return newState;
    });
  };

  const toggleDayComplete = () => {
    setCompletedWorkouts(prev => {
      const newState = { ...prev };
      const dayState = { ...newState[currentWeek][selectedDay] };
      const newCompleted = !dayState.completed;
      dayState.completed = newCompleted;
      dayState.exercises = {};
      dayData.exercises.forEach((_, idx) => { dayState.exercises[idx] = newCompleted; });
      newState[currentWeek] = { ...newState[currentWeek], [selectedDay]: dayState };
      return newState;
    });
  };

  const getWeekProgress = (week) => {
    let completed = 0;
    let total = 0;
    dayOrder.forEach(day => {
      const dayExercises = trainingProgram[week].days[day].exercises;
      total += dayExercises.length;
      dayExercises.forEach((_, idx) => {
        if (completedWorkouts[week]?.[day]?.exercises?.[idx]) completed++;
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getTotalProgress = () => {
    let completed = 0;
    let total = 0;
    for (let w = 1; w <= 6; w++) {
      dayOrder.forEach(day => {
        const dayExercises = trainingProgram[w].days[day].exercises;
        total += dayExercises.length;
        dayExercises.forEach((_, idx) => {
          if (completedWorkouts[w]?.[day]?.exercises?.[idx]) completed++;
        });
      });
    }
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const progressChartData = Array.from({ length: 6 }, (_, i) => ({
    week: `Week ${i + 1}`,
    progress: getWeekProgress(i + 1),
    target: 100
  }));

  const weeklyBreakdown = dayOrder.map(day => ({
    day: dayLabels[day],
    exercises: trainingProgram[currentWeek].days[day].exercises.length,
    completed: Object.values(completedWorkouts[currentWeek]?.[day]?.exercises || {}).filter(Boolean).length
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Mountain className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Snowboard Ready</h1>
                <p className="text-blue-300 text-sm">6-Week Fitness Program</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="font-medium">{getTotalProgress()}% Complete</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-black/20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1">
            {[
              { id: 'schedule', icon: Calendar, label: 'Schedule' },
              { id: 'progress', icon: Activity, label: 'Progress' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                  view === tab.id
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {view === 'schedule' ? (
          <div className="space-y-6">
            {/* Week Selector */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setCurrentWeek(w => Math.max(1, w - 1))}
                  disabled={currentWeek === 1}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <h2 className="text-2xl font-bold">{weekData.name}</h2>
                  <p className="text-blue-300">{weekData.focus}</p>
                </div>
                <button
                  onClick={() => setCurrentWeek(w => Math.min(6, w + 1))}
                  disabled={currentWeek === 6}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Week Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/60">Week Progress</span>
                  <span className="text-blue-300 font-medium">{getWeekProgress(currentWeek)}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${getWeekProgress(currentWeek)}%` }}
                  />
                </div>
              </div>

              {/* Day Selector */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {dayOrder.map(day => {
                  const isComplete = completedWorkouts[currentWeek]?.[day]?.completed;
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedDay === day
                          ? 'bg-blue-500 text-white'
                          : isComplete
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : 'bg-white/10 text-white/70 hover:bg-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isComplete && <CheckCircle className="w-4 h-4" />}
                        <span>{dayLabels[day]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Workout Card */}
            <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600/30 to-cyan-600/30 px-6 py-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-lg">
                      <Dumbbell className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{dayData.title}</h3>
                      <p className="text-blue-300 text-sm capitalize">{selectedDay}</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleDayComplete}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      completedWorkouts[currentWeek]?.[selectedDay]?.completed
                        ? 'bg-green-500 text-white'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {completedWorkouts[currentWeek]?.[selectedDay]?.completed ? 'Completed ✓' : 'Mark All Done'}
                  </button>
                </div>
              </div>

              {/* Exercise List */}
              <div className="divide-y divide-white/5">
                {dayData.exercises.map((exercise, idx) => {
                  const isComplete = completedWorkouts[currentWeek]?.[selectedDay]?.exercises?.[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleExercise(idx)}
                      className={`px-6 py-4 flex items-center gap-4 cursor-pointer transition-all hover:bg-white/5 ${
                        isComplete ? 'bg-green-500/10' : ''
                      }`}
                    >
                      <div className={`flex-shrink-0 transition-colors ${isComplete ? 'text-green-400' : 'text-white/30'}`}>
                        {isComplete ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                      </div>
                      <div className="flex-grow">
                        <h4 className={`font-medium ${isComplete ? 'line-through text-white/50' : ''}`}>
                          {exercise.name}
                        </h4>
                        <p className="text-sm text-white/50">{exercise.notes}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-blue-300 font-medium">{exercise.sets} × {exercise.reps}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Progress View */
          <div className="space-y-6">
            {/* Overall Progress Card */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Overall Progress
              </h2>
              <div className="flex items-center gap-6">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="none" className="text-white/10" />
                    <circle
                      cx="64" cy="64" r="56"
                      stroke="url(#progressGradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${getTotalProgress() * 3.52} 352`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold">{getTotalProgress()}%</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <p className="text-white/60 mb-2">You're making great progress toward your snowboarding trip!</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-blue-400">6</div>
                      <div className="text-sm text-white/60">Weeks Total</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-green-400">{currentWeek}</div>
                      <div className="text-sm text-white/60">Current Week</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-cyan-400">{6 - currentWeek}</div>
                      <div className="text-sm text-white/60">Weeks Left</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Progress Chart */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-4">Weekly Progress</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={progressChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" />
                    <YAxis stroke="rgba(255,255,255,0.5)" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      labelStyle={{ color: 'white' }}
                    />
                    <Bar dataKey="progress" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Current Week Breakdown */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold mb-4">Week {currentWeek} Breakdown</h2>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyBreakdown} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="rgba(255,255,255,0.5)" />
                    <YAxis dataKey="day" type="category" stroke="rgba(255,255,255,0.5)" width={40} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="exercises" fill="rgba(255,255,255,0.2)" radius={[0, 4, 4, 0]} name="Total" />
                    <Bar dataKey="completed" fill="#22C55E" radius={[0, 4, 4, 0]} name="Completed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Week Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }, (_, i) => {
                const week = i + 1;
                const progress = getWeekProgress(week);
                return (
                  <button
                    key={week}
                    onClick={() => { setCurrentWeek(week); setView('schedule'); }}
                    className={`p-4 rounded-xl border transition-all hover:scale-105 ${
                      week === currentWeek
                        ? 'bg-blue-500/20 border-blue-500'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="text-sm text-white/60 mb-1">Week {week}</div>
                    <div className="text-2xl font-bold mb-2">{progress}%</div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 py-6 border-t border-white/10 text-center text-white/40 text-sm">
        <p>🏂 Stay consistent and you'll crush the slopes!</p>
      </footer>
    </div>
  );
}
