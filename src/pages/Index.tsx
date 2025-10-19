import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { ArrowRight, Car, Calendar, Wrench, Package, Shield, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const features = [
    {
      icon: Car,
      title: "Unit Management",
      description: "Associate and track your vehicles by chassis number with comprehensive service history",
    },
    {
      icon: Calendar,
      title: "Smart Appointments",
      description: "Schedule technical services with real-time availability and automated reminders",
    },
    {
      icon: Wrench,
      title: "AI Assistance",
      description: "Get roadside help with intelligent route optimization for faster response times",
    },
    {
      icon: Package,
      title: "Spare Parts",
      description: "Browse our catalog with real-time branch availability and instant ordering",
    },
    {
      icon: Shield,
      title: "Admin Portal",
      description: "Manage receipts, payments, and financial documents all in one secure place",
    },
    {
      icon: Zap,
      title: "Sales Channel",
      description: "Track quotes and deliveries with comprehensive analytics and insights",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section
        className="relative flex items-center justify-center py-32 px-4"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/80 backdrop-blur-sm" />
        <div className="relative z-10 container max-w-6xl text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Complete Automotive
            <br />
            <span className="hero-gradient bg-clip-text text-transparent">Service Platform</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Streamline your automotive service operations with our comprehensive digital platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="hero-gradient text-white text-lg px-8 py-6">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-muted/50">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground">
              Powerful features to manage your automotive service business
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="card-shadow bg-card hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg hero-gradient mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Service?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join hundreds of businesses using AutoService Pro to streamline their operations
          </p>
          <Link to="/auth?signup=true">
            <Button size="lg" className="accent-gradient text-white text-lg px-8 py-6">
              Create Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8 px-4">
        <div className="container max-w-6xl text-center text-sm text-muted-foreground">
          <p>&copy; 2025 AutoService Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
