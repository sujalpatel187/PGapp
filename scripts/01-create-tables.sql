-- Create users table with roles
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('pg_user', 'kitchen_staff', 'manager')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create dishes table
CREATE TABLE IF NOT EXISTS dishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  meal_type VARCHAR(50) NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner')),
  image_url TEXT,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create daily menu table
CREATE TABLE IF NOT EXISTS daily_menu (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  meal_date DATE NOT NULL,
  meal_type VARCHAR(50) NOT NULL,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(meal_date, meal_type)
);

-- Create dish prep logs (kitchen staff marking completion)
CREATE TABLE IF NOT EXISTS dish_prep_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  prepared_by UUID NOT NULL REFERENCES users(id),
  meal_date DATE NOT NULL,
  meal_type VARCHAR(50) NOT NULL,
  image_url TEXT,
  status VARCHAR(50) DEFAULT 'completed' CHECK (status IN ('completed', 'pending')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create ratings table
CREATE TABLE IF NOT EXISTS ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  meal_date DATE NOT NULL,
  rating INT NOT NULL CHECK (rating >= 0 AND rating <= 5),
  feedback TEXT,
  issue_image_url TEXT,
  has_issue BOOLEAN DEFAULT FALSE,
  issue_description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create feedback analytics table
CREATE TABLE IF NOT EXISTS feedback_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  meal_date DATE NOT NULL,
  total_ratings INT DEFAULT 0,
  average_rating FLOAT DEFAULT 0,
  positive_count INT DEFAULT 0,
  negative_count INT DEFAULT 0,
  common_issues TEXT,
  ai_summary TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_daily_menu_date ON daily_menu(meal_date);
CREATE INDEX idx_ratings_user ON ratings(user_id);
CREATE INDEX idx_ratings_date ON ratings(meal_date);
CREATE INDEX idx_prep_logs_date ON dish_prep_logs(meal_date);
CREATE INDEX idx_dishes_meal_type ON dishes(meal_type);
