
"use client";

import { useState } from 'react';
import { ecoDrivingAssistant, EcoDrivingAssistantOutput } from '@/ai/flows/eco-driving-assistant-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Zap, Leaf, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function EcoAssistantPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EcoDrivingAssistantOutput | null>(null);
  const [formData, setFormData] = useState({
    scooterModel: '',
    ridingStyle: 'moderate' as const,
    currentRangeKm: 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await ecoDrivingAssistant({
        scooterModel: formData.scooterModel || 'Sarle Model X',
        ridingStyle: formData.ridingStyle,
        currentRangeKm: formData.currentRangeKm > 0 ? formData.currentRangeKm : undefined
      });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 container mx-auto px-4 max-w-4xl">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="text-primary h-8 w-8" /> 
          AI Eco-Driving Assistant
        </h1>
        <p className="text-muted-foreground text-lg">
          Maximize your range and understand your environmental impact with personalized insights.
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Rider Profile</CardTitle>
            <CardDescription>Tell us about your scooter and how you ride.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="model">Scooter Model</Label>
                  <Input 
                    id="model" 
                    placeholder="e.g. Sarle Model X" 
                    value={formData.scooterModel}
                    onChange={(e) => setFormData({...formData, scooterModel: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="style">Typical Riding Style</Label>
                  <Select 
                    defaultValue="moderate"
                    onValueChange={(val: any) => setFormData({...formData, ridingStyle: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conservative">Conservative (Range focused)</SelectItem>
                      <SelectItem value="moderate">Moderate (Balanced)</SelectItem>
                      <SelectItem value="aggressive">Aggressive (Speed focused)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="range">Current Range (km) - Optional</Label>
                  <Input 
                    id="range" 
                    type="number" 
                    placeholder="e.g. 80" 
                    onChange={(e) => setFormData({...formData, currentRangeKm: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <Button type="submit" size="lg" className="w-full rounded-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Your Data...
                  </>
                ) : (
                  <>Get Personalized Tips <Zap className="ml-2 h-4 w-4" /></>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {result && (
          <div className="grid gap-8 md:grid-cols-2 animate-in fade-in slide-in-from-bottom duration-500">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="text-primary h-5 w-5" /> Eco-Driving Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.ecoDrivingTips.map((tip, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle2 className="text-primary h-5 w-5 mt-0.5 shrink-0" />
                    <p className="text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-secondary/20 bg-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="text-secondary h-5 w-5" /> Environmental Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.environmentalImpactFacts.map((fact, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="h-2 w-2 rounded-full bg-secondary mt-2 shrink-0" />
                    <p className="text-sm leading-relaxed italic">{fact}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
