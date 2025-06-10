
import { useState, useEffect } from 'react';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { Clock, MapPin, Star } from 'lucide-react';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const { data, error } = await supabase
        .from('packages')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setPackages(data || []);
    } catch (error) {
      console.error('Error fetching packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'beach', 'adventure', 'nature', 'cultural'];
  
  const filteredPackages = activeTab === 'all' 
    ? packages 
    : packages.filter((pkg: any) => pkg.category?.toLowerCase() === activeTab);

  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      
      <HeroBanner
        title="Explore Travel Packages"
        subtitle="Discover amazing destinations with our carefully curated travel packages"
        backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop"
        ctaText="View All Packages"
        ctaAction={() => setActiveTab('all')}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Travel Packages</h1>
          <p className="text-xl text-muted-foreground">
            Choose from our wide selection of travel packages designed for every type of traveler
          </p>
        </div>

        {/* Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-5 max-w-2xl mx-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="capitalize">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Packages Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading packages...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg: any) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video bg-cover bg-center" style={{ backgroundImage: `url(${pkg.image_url})` }}>
                  <div className="w-full h-full bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                    {pkg.is_featured && (
                      <Badge className="bg-orange-500 text-white">Featured</Badge>
                    )}
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{pkg.title}</CardTitle>
                    <div className="text-right">
                      {pkg.original_price && (
                        <div className="text-sm text-muted-foreground line-through">
                          ₹{pkg.original_price}
                        </div>
                      )}
                      <div className="text-2xl font-bold text-primary">₹{pkg.price}</div>
                    </div>
                  </div>
                  <CardDescription>{pkg.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      {pkg.duration}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2" />
                      {pkg.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="w-4 h-4 mr-2" />
                      {pkg.category}
                    </div>
                  </div>
                  
                  {pkg.features && (
                    <div className="mb-6">
                      <h4 className="font-semibold mb-2">Includes:</h4>
                      <div className="flex flex-wrap gap-1">
                        {pkg.features.slice(0, 3).map((feature: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {pkg.features.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{pkg.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 docomo-gradient">
                      Book Package
                    </Button>
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredPackages.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No packages found for this category.</p>
          </div>
        )}
      </div>
      
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppFloat />
      <ContactFormFloat />
      <ScrollToTop />
    </div>
  );
};

export default Packages;
