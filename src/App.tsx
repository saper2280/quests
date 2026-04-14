import { useState, useEffect } from 'react'
import './App.css'

interface UserData {
  sex: string
  age: number
  occupation: string
  city: string
  country: string
}

interface Quest {
  id: number
  description: string
  completed: boolean
  exp: number
}

function App() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [quests, setQuests] = useState<Quest[]>([])
  const [exp, setExp] = useState(0)

  useEffect(() => {
    const savedUser = localStorage.getItem('userData')
    const savedQuests = localStorage.getItem('quests')
    const savedExp = localStorage.getItem('exp')
    if (savedUser) {
      setUserData(JSON.parse(savedUser))
    }
    if (savedQuests) {
      setQuests(JSON.parse(savedQuests))
    }
    if (savedExp) {
      setExp(parseInt(savedExp))
    }
  }, [])

  const generateQuests = (user: UserData): Quest[] => {
    // AI-inspired quest templates with dynamic content
    const questTemplates = [
      // Physical & Health
      { template: 'Exercise for {time} minutes using {activity}', exp: 10, category: 'health' },
      { template: 'Prepare and eat a healthy meal featuring {ingredient}', exp: 12, category: 'health' },
      { template: 'Take a {duration} walk in {location}', exp: 8, category: 'health' },

      // Learning & Growth
      { template: 'Learn about {topic} for {time} minutes', exp: 15, category: 'learning' },
      { template: 'Read {pages} pages from a book about {subject}', exp: 18, category: 'learning' },
      { template: 'Watch an educational video on {skill}', exp: 14, category: 'learning' },

      // Social & Community
      { template: 'Reach out to {person} and have a meaningful conversation', exp: 20, category: 'social' },
      { template: 'Help {someone} with {task}', exp: 25, category: 'social' },
      { template: 'Join a {group} discussion or meeting', exp: 16, category: 'social' },

      // Creativity & Hobbies
      { template: 'Spend {time} minutes practicing {hobby}', exp: 15, category: 'creative' },
      { template: 'Create something new: {creation}', exp: 22, category: 'creative' },
      { template: 'Explore {art_form} and create a small piece', exp: 20, category: 'creative' },

      // Productivity & Goals
      { template: 'Work on {project} for {time} minutes', exp: 18, category: 'productivity' },
      { template: 'Organize and clean {area}', exp: 12, category: 'productivity' },
      { template: 'Plan and prepare for {upcoming_event}', exp: 16, category: 'productivity' },

      // Exploration & Adventure
      { template: 'Visit {place} in {city} and learn something new', exp: 20, category: 'exploration' },
      { template: 'Try a new {activity} you\'ve never done before', exp: 18, category: 'exploration' },
      { template: 'Explore {culture} through food, music, or tradition', exp: 15, category: 'exploration' }
    ]

    // Special epic quests
    const epicQuests = [
      {
        template: 'The Local Legend Ranking: Identify a specific niche item (e.g., almond croissants, spicy miso ramen, or thrift store vinyl) and visit every shop in your city that sells it. Create a "Power Ranking" spreadsheet with at least five metrics and share it with exactly one stranger who looks like they\'d appreciate it.',
        exp: 50,
        category: 'epic'
      },
      {
        template: 'The Analog Nomad: Spend 24 hours without looking at a screen (phones, tablets, AI interfaces, or TVs). Navigate to a location you\'ve never been to using only a physical paper map or by asking for directions.',
        exp: 40,
        category: 'epic'
      },
      {
        template: 'The Stranger\'s Library Recommendation: Go to a public library or bookstore. Ask a stranger or a librarian for the one book that "changed how they saw the world." Read at least the first 50 pages, even if it\'s a genre you usually hate.',
        exp: 35,
        category: 'epic'
      },
      {
        template: 'The Urban Inventory Audit: Go through your living space and find 10 items you haven\'t touched in a year. Find a "meaningful quest" for each—gifting them to someone who needs them or repurposing them into something new.',
        exp: 30,
        category: 'epic'
      },
      {
        template: 'The Signature Dish Mastery: Choose one complex dish you\'ve always wanted to make and cook it every Sunday for a month. By the fourth week, host a "tasting" for friends or family without using a recipe.',
        exp: 45,
        category: 'epic'
      },
      {
        template: 'The Mimic Who Forgot to Bite: The party finds a chest that is clearly a Mimic, but instead of attacking, it\'s crying. It has "Identity Dysphoria" and wants to be a real piece of furniture. Help it "blend in" to a high-class mansion.',
        exp: 60,
        category: 'epic'
      },
      {
        template: 'The Library of Lost Echoes: Enter a library where the books don\'t have text; they contain the sounds of historical events. Someone has "muted" a specific decade of history. Find the physical "Vocal Cord" of the library to restore the sound.',
        exp: 55,
        category: 'epic'
      },
      {
        template: 'The Silent Heist: Steal a jewel from a vault protected by "Sonic Golems" that attack anything louder than a whisper. The floor is covered in bubble wrap and dry autumn leaves. Complete the entire heist using only hand signals.',
        exp: 65,
        category: 'epic'
      },
      {
        template: 'The Accidental Deity: While clearing a basement, you discover a civilization of tiny, sentient mold-people who worship you as their god. A rival "god" (the neighbor\'s cat or a rogue Roomba) is threatening their existence. Protect them without destroying their world.',
        exp: 70,
        category: 'epic'
      },
      {
        template: 'The Time-Loop Tavern: You enter a tavern where the same 10 minutes repeat infinitely. To break the loop, prevent a specific glass of ale from spilling, which triggers a chain reaction leading to a brawl.',
        exp: 75,
        category: 'epic'
      }
    ]

    // Combine regular and epic templates
    const allTemplates = [...questTemplates, ...epicQuests]

    // Dynamic content pools based on user data
    const activities = ['yoga', 'running', 'swimming', 'dancing', 'weight training', 'cycling']
    const ingredients = ['vegetables', 'protein', 'grains', 'fruits', 'herbs', 'spices']
    const locations = ['your neighborhood', 'a park', 'nature trails', user.city || 'your city']
    const times = ['20', '30', '45', '60']
    const durations = ['20-minute', '30-minute', '45-minute', '1-hour']
    const topics = ['history', 'science', 'technology', 'art', 'psychology', 'economics', 'philosophy']
    const subjects = ['personal development', 'world events', 'nature', 'human behavior', 'innovation']
    const skills = ['coding', 'cooking', 'photography', 'writing', 'music', 'languages']
    const pages = ['10', '15', '20', '25']
    const people = ['a family member', 'an old friend', 'a colleague', 'a neighbor']
    const someones = ['a family member', 'a friend', 'a neighbor', 'a colleague']
    const tasks = ['grocery shopping', 'housework', 'learning something new', 'running errands']
    const groups = ['online community', 'local club', 'family gathering', 'work team']
    const hobbies = ['drawing', 'playing music', 'writing', 'photography', 'gardening', 'cooking']
    const creations = ['a poem', 'a sketch', 'a short story', 'a recipe', 'a playlist', 'a plan']
    const artForms = ['digital art', 'poetry', 'music composition', 'photography', 'crafting']
    const projects = ['personal goals', 'work tasks', 'creative projects', 'learning objectives']
    const areas = ['your workspace', 'your living space', 'your digital files', 'your schedule']
    const upcomingEvents = ['tomorrow', 'the weekend', 'next week', 'an important meeting']
    const places = ['a museum', 'a historical site', 'a local business', 'a park', 'a library']
    const cultures = ['local', 'Asian', 'European', 'Latin American', 'African', 'Middle Eastern']

    // Occupation-specific additions
    if (user.occupation === 'student') {
      questTemplates.push(
        { template: 'Complete {assignment} for {subject}', exp: 20, category: 'productivity' },
        { template: 'Study {topic} for your upcoming {exam_type}', exp: 25, category: 'learning' },
        { template: 'Review class notes on {subject}', exp: 15, category: 'learning' }
      )
    } else if (user.occupation === 'worker') {
      questTemplates.push(
        { template: 'Complete {work_task} at your job', exp: 20, category: 'productivity' },
        { template: 'Prepare for your next {meeting_type} meeting', exp: 18, category: 'productivity' },
        { template: 'Network with {professional} in your field', exp: 22, category: 'social' }
      )
    }

    // Age-appropriate filtering
    let availableTemplates = allTemplates
    if (user.age < 18) {
      availableTemplates = availableTemplates.filter(t => t.category !== 'social' || t.template.includes('family'))
    }

    // Prefer regular quests but occasionally include epic ones
    const regularTemplates = availableTemplates.filter(t => t.category !== 'epic')
    const epicTemplates = availableTemplates.filter(t => t.category === 'epic')
    
    // Generate 5 unique quests (usually 4 regular + 1 epic, but vary it)
    const generatedQuests: Quest[] = []
    const usedTemplates = new Set()

    // First, try to add one epic quest (30% chance)
    if (Math.random() < 0.3 && epicTemplates.length > 0) {
      const epicTemplate = epicTemplates[Math.floor(Math.random() * epicTemplates.length)]
      generatedQuests.push({
        id: Date.now(),
        description: epicTemplate.template,
        completed: false,
        exp: epicTemplate.exp
      })
    }

    // Fill remaining slots with regular quests
    while (generatedQuests.length < 5 && usedTemplates.size < regularTemplates.length) {
      const template = regularTemplates[Math.floor(Math.random() * regularTemplates.length)]
      
      if (usedTemplates.has(template.template)) continue
      usedTemplates.add(template.template)

      let description = template.template

      // Replace placeholders with dynamic content (only for regular templates)
      if (template.category !== 'epic') {
        const replacements = {
          '{time}': times[Math.floor(Math.random() * times.length)],
          '{duration}': durations[Math.floor(Math.random() * durations.length)],
          '{activity}': activities[Math.floor(Math.random() * activities.length)],
          '{ingredient}': ingredients[Math.floor(Math.random() * ingredients.length)],
          '{location}': locations[Math.floor(Math.random() * locations.length)],
          '{topic}': topics[Math.floor(Math.random() * topics.length)],
          '{subject}': subjects[Math.floor(Math.random() * subjects.length)],
          '{skill}': skills[Math.floor(Math.random() * skills.length)],
          '{pages}': pages[Math.floor(Math.random() * pages.length)],
          '{person}': people[Math.floor(Math.random() * people.length)],
          '{someone}': someones[Math.floor(Math.random() * someones.length)],
          '{task}': tasks[Math.floor(Math.random() * tasks.length)],
          '{group}': groups[Math.floor(Math.random() * groups.length)],
          '{hobby}': hobbies[Math.floor(Math.random() * hobbies.length)],
          '{creation}': creations[Math.floor(Math.random() * creations.length)],
          '{art_form}': artForms[Math.floor(Math.random() * artForms.length)],
          '{project}': projects[Math.floor(Math.random() * projects.length)],
          '{area}': areas[Math.floor(Math.random() * areas.length)],
          '{upcoming_event}': upcomingEvents[Math.floor(Math.random() * upcomingEvents.length)],
          '{place}': places[Math.floor(Math.random() * places.length)],
          '{city}': user.city || 'your city',
          '{culture}': cultures[Math.floor(Math.random() * cultures.length)],
          '{assignment}': ['homework', 'project', 'reading assignment', 'lab work'][Math.floor(Math.random() * 4)],
          '{exam_type}': ['test', 'exam', 'quiz', 'presentation'][Math.floor(Math.random() * 4)],
          '{work_task}': ['report', 'presentation', 'analysis', 'project milestone'][Math.floor(Math.random() * 4)],
          '{meeting_type}': ['team', 'client', 'strategy', 'review'][Math.floor(Math.random() * 4)],
          '{professional}': ['colleague', 'mentor', 'industry contact', 'former classmate'][Math.floor(Math.random() * 4)]
        }

        Object.entries(replacements).forEach(([placeholder, value]) => {
          description = description.replace(new RegExp(placeholder, 'g'), value)
        })
      }

      generatedQuests.push({
        id: Date.now() + generatedQuests.length,
        description,
        completed: false,
        exp: template.exp
      })
    }

    return generatedQuests
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data: UserData = {
      sex: formData.get('sex') as string,
      age: parseInt(formData.get('age') as string),
      occupation: formData.get('occupation') as string,
      city: formData.get('city') as string,
      country: formData.get('country') as string,
    }
    setUserData(data)
    const newQuests = generateQuests(data)
    setQuests(newQuests)
    localStorage.setItem('userData', JSON.stringify(data))
    localStorage.setItem('quests', JSON.stringify(newQuests))
    localStorage.setItem('exp', '0')
  }

  const completeQuest = (id: number) => {
    const updatedQuests = quests.map(q => 
      q.id === id ? { ...q, completed: true } : q
    )
    const quest = quests.find(q => q.id === id)
    if (quest) {
      const newExp = exp + quest.exp
      setExp(newExp)
      localStorage.setItem('exp', newExp.toString())
    }
    setQuests(updatedQuests)
    localStorage.setItem('quests', JSON.stringify(updatedQuests))
  }

  const reset = () => {
    setUserData(null)
    setQuests([])
    setExp(0)
    localStorage.clear()
  }

  if (!userData) {
    return (
      <div className="app">
        <h1>Daily Quest App</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Sex:
            <select name="sex" required>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>
            Age:
            <input type="number" name="age" required min="1" max="120" />
          </label>
          <label>
            Occupation:
            <select name="occupation" required>
              <option value="student">Student</option>
              <option value="worker">Worker</option>
              <option value="unemployed">Unemployed</option>
              <option value="retired">Retired</option>
            </select>
          </label>
          <label>
            City:
            <input type="text" name="city" required />
          </label>
          <label>
            Country:
            <input type="text" name="country" required />
          </label>
          <button type="submit">Generate Quests</button>
        </form>
      </div>
    )
  }

  return (
    <div className="app">
      <h1>Daily Quests</h1>
      <p>Experience Points: {exp}</p>
      <div className="profile">
        <h2>Your Profile</h2>
        <p>Sex: {userData.sex}</p>
        <p>Age: {userData.age}</p>
        <p>Occupation: {userData.occupation}</p>
        <p>City: {userData.city}</p>
        <p>Country: {userData.country}</p>
        <p>Quests Completed: {quests.filter(q => q.completed).length} / {quests.length}</p>
      </div>
      <button onClick={reset}>Reset Profile</button>
      <h2>Today's Quests</h2>
      <ul>
        {quests.map(quest => (
          <li key={quest.id} className={quest.exp >= 30 ? 'epic-quest' : ''}>
            <span style={{ textDecoration: quest.completed ? 'line-through' : 'none' }}>
              {quest.description}
            </span>
            <div>Experience: +{quest.exp}</div>
            {!quest.completed && (
              <button onClick={() => completeQuest(quest.id)}>Complete Quest</button>
            )}
            {quest.completed && <div style={{color: '#ffd700'}}>✓ Completed</div>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
