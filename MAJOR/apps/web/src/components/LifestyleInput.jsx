import React from 'react';
import { Cigarette, Wine, Activity, Moon, Utensils, Brain, Droplets } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export default function LifestyleInput({ data = {}, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const defaultData = {
    smoking: 'Never',
    smokingYearsAgo: '',
    alcohol: 'Never',
    exerciseLevel: 'Sedentary',
    exerciseHours: '',
    sleepDuration: '7-8 hours',
    sleepQuality: 'Good',
    dietType: 'Mixed',
    eatingHabits: 'Regular meals',
    stressLevel: 5,
    waterIntake: '2-3L',
    ...data
  };

  return (
    <div className="space-y-6">
      {/* Smoking */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gray-100 rounded-lg"><Cigarette className="w-5 h-5 text-gray-600" /></div>
          <h3 className="font-semibold text-gray-900">Smoking Status</h3>
        </div>
        <RadioGroup 
          value={defaultData.smoking} 
          onValueChange={(val) => handleChange('smoking', val)}
          className="grid grid-cols-2 md:grid-cols-5 gap-3"
        >
          {['Never', 'Quit', 'Occasionally', 'Regularly', 'Heavy'].map(opt => (
            <div key={opt} className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <RadioGroupItem value={opt} id={`smoke-${opt}`} />
              <Label htmlFor={`smoke-${opt}`} className="cursor-pointer flex-1">{opt}</Label>
            </div>
          ))}
        </RadioGroup>
        {defaultData.smoking === 'Quit' && (
          <div className="mt-4 flex items-center gap-3">
            <Label>Years since quitting:</Label>
            <Input 
              type="number" 
              className="w-24" 
              value={defaultData.smokingYearsAgo} 
              onChange={e => handleChange('smokingYearsAgo', e.target.value)} 
            />
          </div>
        )}
      </div>

      {/* Alcohol */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-50 rounded-lg"><Wine className="w-5 h-5 text-purple-600" /></div>
          <h3 className="font-semibold text-gray-900">Alcohol Consumption</h3>
        </div>
        <Select value={defaultData.alcohol} onValueChange={(val) => handleChange('alcohol', val)}>
          <SelectTrigger className="w-full md:w-1/2">
            <SelectValue placeholder="Select frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Never">Never</SelectItem>
            <SelectItem value="Socially">Socially (1-2 times/month)</SelectItem>
            <SelectItem value="Regularly">Regularly (1-2 times/week)</SelectItem>
            <SelectItem value="Frequently">Frequently (3-4 times/week)</SelectItem>
            <SelectItem value="Daily">Daily</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Physical Activity */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-orange-50 rounded-lg"><Activity className="w-5 h-5 text-orange-600" /></div>
          <h3 className="font-semibold text-gray-900">Physical Activity</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label className="mb-2 block">Activity Level</Label>
            <Select value={defaultData.exerciseLevel} onValueChange={(val) => handleChange('exerciseLevel', val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Sedentary">Sedentary (Little to no exercise)</SelectItem>
                <SelectItem value="Lightly active">Lightly active (1-3 days/week)</SelectItem>
                <SelectItem value="Moderately active">Moderately active (3-5 days/week)</SelectItem>
                <SelectItem value="Very active">Very active (6-7 days/week)</SelectItem>
                <SelectItem value="Athlete">Athlete (Physical job or hard training)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Hours per week (approx)</Label>
            <Input 
              type="number" 
              placeholder="e.g. 3" 
              value={defaultData.exerciseHours} 
              onChange={e => handleChange('exerciseHours', e.target.value)} 
            />
          </div>
        </div>
      </div>

      {/* Sleep & Diet */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-50 rounded-lg"><Moon className="w-5 h-5 text-indigo-600" /></div>
            <h3 className="font-semibold text-gray-900">Sleep Pattern</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Average duration</Label>
              <Select value={defaultData.sleepDuration} onValueChange={(val) => handleChange('sleepDuration', val)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="<5 hours">Less than 5 hours</SelectItem>
                  <SelectItem value="5-6 hours">5-6 hours</SelectItem>
                  <SelectItem value="7-8 hours">7-8 hours</SelectItem>
                  <SelectItem value="9-10 hours">9-10 hours</SelectItem>
                  <SelectItem value=">10 hours">More than 10 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Quality</Label>
              <Select value={defaultData.sleepQuality} onValueChange={(val) => handleChange('sleepQuality', val)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-50 rounded-lg"><Utensils className="w-5 h-5 text-green-600" /></div>
            <h3 className="font-semibold text-gray-900">Diet & Nutrition</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Diet Type</Label>
              <Select value={defaultData.dietType} onValueChange={(val) => handleChange('dietType', val)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="Non-vegetarian">Non-vegetarian</SelectItem>
                  <SelectItem value="Vegan">Vegan</SelectItem>
                  <SelectItem value="Mixed">Mixed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Eating Habits</Label>
              <Select value={defaultData.eatingHabits} onValueChange={(val) => handleChange('eatingHabits', val)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Regular meals">Regular meals</SelectItem>
                  <SelectItem value="Frequent snacking">Frequent snacking</SelectItem>
                  <SelectItem value="Intermittent fasting">Intermittent fasting</SelectItem>
                  <SelectItem value="Irregular">Irregular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Stress & Water */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-50 rounded-lg"><Brain className="w-5 h-5 text-red-600" /></div>
            <h3 className="font-semibold text-gray-900">Stress Level</h3>
          </div>
          <div className="px-2 pt-4 pb-2">
            <Slider 
              value={[defaultData.stressLevel]} 
              onValueChange={(val) => handleChange('stressLevel', val[0])} 
              max={10} step={1} 
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Very Low</span>
              <span>Moderate</span>
              <span>Very High</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg"><Droplets className="w-5 h-5 text-blue-600" /></div>
            <h3 className="font-semibold text-gray-900">Daily Water Intake</h3>
          </div>
          <Select value={defaultData.waterIntake} onValueChange={(val) => handleChange('waterIntake', val)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="<1L">Less than 1 Liter</SelectItem>
              <SelectItem value="1-2L">1 to 2 Liters</SelectItem>
              <SelectItem value="2-3L">2 to 3 Liters</SelectItem>
              <SelectItem value="3-4L">3 to 4 Liters</SelectItem>
              <SelectItem value=">4L">More than 4 Liters</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}