t 
-- Create profiles table for user information
CREATE TABLE public.profiles (
  id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  email text,
  full_name text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  PRIMARY KEY (id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data ->> 'full_name', '')
  );
  RETURN new;
END;
$$;

-- Create trigger for new user registration
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create packages table for dynamic content management
CREATE TABLE public.packages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text,
  price decimal(10,2) NOT NULL,
  original_price decimal(10,2),
  duration text,
  location text,
  category text,
  image_url text,
  features text[], -- Array of features
  is_featured boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS for packages
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read packages
CREATE POLICY "Anyone can view packages" ON public.packages
  FOR SELECT USING (true);

-- Only admins can modify packages
CREATE POLICY "Only admins can modify packages" ON public.packages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Insert sample packages
INSERT INTO public.packages (title, description, price, original_price, duration, location, category, image_url, features, is_featured) VALUES
('Goa Beach Paradise', 'Relax on pristine beaches with luxury accommodations', 25000, 30000, '5 Days / 4 Nights', 'Goa', 'Beach', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400', ARRAY['Beach Resort', 'All Meals', 'Airport Transfer', 'Sightseeing'], true),
('Himalayan Adventure', 'Experience the majestic Himalayas with trekking and sightseeing', 35000, 42000, '7 Days / 6 Nights', 'Manali', 'Adventure', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', ARRAY['Mountain Lodge', 'Trekking Guide', 'All Meals', 'Adventure Activities'], true),
('Kerala Backwaters', 'Cruise through serene backwaters and lush landscapes', 28000, 33000, '6 Days / 5 Nights', 'Kerala', 'Nature', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400', ARRAY['Houseboat Stay', 'Traditional Cuisine', 'Ayurvedic Spa', 'Cultural Tours'], true);
