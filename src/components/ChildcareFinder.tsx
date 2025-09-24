import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/childcare-hero.jpg';

interface Caregiver {
  id: string;
  name: string;
  type: 'babysitter' | 'nanny' | 'daycare';
  image: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  verified: boolean;
  available: boolean;
  location: string;
  experience: string;
  specialties: string[];
  emergencyAvailable: boolean;
  bio: string;
}

const mockCaregivers: Caregiver[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    type: 'babysitter',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b68b1f42?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviews: 127,
    hourlyRate: 18,
    verified: true,
    available: true,
    location: 'Downtown',
    experience: '5+ years',
    specialties: ['Newborns', 'Toddlers', 'CPR Certified'],
    emergencyAvailable: true,
    bio: 'Experienced babysitter with a passion for child development and safety.'
  },
  {
    id: '2',
    name: 'Michael Chen',
    type: 'nanny',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    reviews: 89,
    hourlyRate: 25,
    verified: true,
    available: true,
    location: 'Westside',
    experience: '8+ years',
    specialties: ['School Age', 'Homework Help', 'Transportation'],
    emergencyAvailable: false,
    bio: 'Professional nanny with educational background and excellent references.'
  },
  {
    id: '3',
    name: 'Little Angels Daycare',
    type: 'daycare',
    image: 'https://images.unsplash.com/photo-1587760604491-591b2c1001cd?w=150&h=150&fit=crop',
    rating: 4.7,
    reviews: 203,
    hourlyRate: 15,
    verified: true,
    available: true,
    location: 'North District',
    experience: '15+ years',
    specialties: ['Full-time Care', 'Early Education', 'Licensed'],
    emergencyAvailable: true,
    bio: 'State-licensed daycare center with experienced staff and educational programs.'
  },
  {
    id: '4',
    name: 'Emma Rodriguez',
    type: 'babysitter',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviews: 156,
    hourlyRate: 20,
    verified: true,
    available: false,
    location: 'South Bay',
    experience: '6+ years',
    specialties: ['Special Needs', 'Overnight Care', 'Pet Friendly'],
    emergencyAvailable: true,
    bio: 'Specialized in caring for children with special needs and flexible scheduling.'
  },
  {
    id: '5',
    name: 'David Wilson',
    type: 'nanny',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 4.6,
    reviews: 72,
    hourlyRate: 22,
    verified: true,
    available: true,
    location: 'East Village',
    experience: '4+ years',
    specialties: ['Outdoor Activities', 'Sports', 'Cooking'],
    emergencyAvailable: false,
    bio: 'Active male nanny who loves outdoor activities and sports with children.'
  },
  {
    id: '6',
    name: 'Sunshine Kids Center',
    type: 'daycare',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150&h=150&fit=crop',
    rating: 4.8,
    reviews: 184,
    hourlyRate: 18,
    verified: true,
    available: true,
    location: 'Central Park',
    experience: '20+ years',
    specialties: ['Infant Care', 'Preschool Program', 'Organic Meals'],
    emergencyAvailable: true,
    bio: 'Premium daycare center with organic meals and comprehensive early education.'
  }
];

const ChildcareFinder: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [filteredCaregivers, setFilteredCaregivers] = useState(mockCaregivers);

  const filterCaregivers = (search: string, type: string) => {
    let filtered = mockCaregivers;

    if (type !== 'all') {
      filtered = filtered.filter(caregiver => caregiver.type === type);
    }

    if (search) {
      filtered = filtered.filter(caregiver =>
        caregiver.name.toLowerCase().includes(search.toLowerCase()) ||
        caregiver.location.toLowerCase().includes(search.toLowerCase()) ||
        caregiver.specialties.some(specialty => 
          specialty.toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    setFilteredCaregivers(filtered);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    filterCaregivers(value, selectedType);
  };

  const handleTypeFilter = (type: string) => {
    setSelectedType(type);
    filterCaregivers(searchTerm, type);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'babysitter': return <Icon icon="mdi:baby-face-outline" className="w-4 h-4" />;
      case 'nanny': return <Icon icon="mdi:account-group" className="w-4 h-4" />;
      case 'daycare': return <Icon icon="mdi:office-building" className="w-4 h-4" />;
      default: return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'babysitter': return 'bg-primary text-primary-foreground';
      case 'nanny': return 'bg-success text-success-foreground';
      case 'daycare': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-success/80" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find Trusted 
            <span className="block text-secondary">Childcare</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Verified babysitters, professional nannies, and licensed daycare centers. 
            Your family's safety is our priority.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Icon icon="mdi:magnify" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search by name, location, or specialty..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg bg-white/95 backdrop-blur border-0 shadow-hover"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { key: 'all', label: 'All Caregivers', icon: 'mdi:heart' },
              { key: 'babysitter', label: 'Babysitters', icon: 'mdi:baby-face-outline' },
              { key: 'nanny', label: 'Nannies', icon: 'mdi:account-group' },
              { key: 'daycare', label: 'Daycare Centers', icon: 'mdi:office-building' }
            ].map(({ key, label, icon }) => (
              <Button
                key={key}
                variant={selectedType === key ? "default" : "secondary"}
                size="lg"
                onClick={() => handleTypeFilter(key)}
                className="gap-2 shadow-card hover:shadow-hover transition-all duration-300"
              >
                <Icon icon={icon} className="w-4 h-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Caregivers Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Trusted Caregivers Near You
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              All our caregivers are background-checked, verified, and ready to provide 
              exceptional care for your family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaregivers.map((caregiver) => (
              <Card 
                key={caregiver.id} 
                className="group hover:shadow-hover transition-all duration-300 transform hover:-translate-y-2 bg-gradient-card border-0 shadow-card"
              >
                <CardHeader className="pb-4">
                  <div className="relative">
                    <img
                      src={caregiver.image}
                      alt={caregiver.name}
                      className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                    />
                    {caregiver.verified && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-verified text-verified-foreground shadow-trust gap-1">
                          <Icon icon="mdi:shield-check" className="w-3 h-3" />
                          Verified
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-center mt-4">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {caregiver.name}
                    </h3>
                    
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <Badge className={getTypeColor(caregiver.type)}>
                        {getTypeIcon(caregiver.type)}
                        {caregiver.type.charAt(0).toUpperCase() + caregiver.type.slice(1)}
                      </Badge>
                      {caregiver.available ? (
                        <Badge variant="outline" className="text-success border-success">
                          <Icon icon="mdi:clock-check" className="w-3 h-3 mr-1" />
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-muted-foreground">
                          <Icon icon="mdi:clock" className="w-3 h-3 mr-1" />
                          Busy
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Icon
                            key={i}
                            icon={i < Math.floor(caregiver.rating) ? 'mdi:star' : 'mdi:star-outline'}
                            className={`w-4 h-4 ${
                              i < Math.floor(caregiver.rating)
                                ? 'text-warning'
                                : 'text-muted'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {caregiver.rating}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ({caregiver.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Icon icon="mdi:map-marker" className="w-4 h-4" />
                      <span className="text-sm">{caregiver.location}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        ${caregiver.hourlyRate}
                      </div>
                      <div className="text-sm text-muted-foreground">per hour</div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon icon="mdi:account-group" className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Experience: {caregiver.experience}</span>
                    </div>
                    {caregiver.emergencyAvailable && (
                      <div className="flex items-center gap-2 mb-2">
                        <Icon icon="mdi:phone" className="w-4 h-4 text-success" />
                        <span className="text-sm text-success font-medium">Emergency available</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {caregiver.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {caregiver.specialties.slice(0, 3).map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      View Profile
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-trust shadow-trust hover:shadow-hover"
                      disabled={!caregiver.available}
                    >
                      Contact Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCaregivers.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">
                No caregivers found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or browse all available caregivers.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-success/5">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Why Families Trust Our Platform
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-trust rounded-full flex items-center justify-center mx-auto shadow-trust">
                <Icon icon="mdi:shield-check" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Background Verified</h3>
              <p className="text-muted-foreground">
                All caregivers undergo comprehensive background checks and identity verification.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-trust rounded-full flex items-center justify-center mx-auto shadow-trust">
                <Icon icon="mdi:star" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Reviewed & Rated</h3>
              <p className="text-muted-foreground">
                Real reviews from real families help you make informed decisions.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-trust rounded-full flex items-center justify-center mx-auto shadow-trust">
                <Icon icon="mdi:phone" className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">24/7 Support</h3>
              <p className="text-muted-foreground">
                Emergency contacts and round-the-clock customer support for peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChildcareFinder;