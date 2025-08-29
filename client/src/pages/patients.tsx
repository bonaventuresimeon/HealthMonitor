import { Sidebar } from "@/components/sidebar";
import { PatientSwiper } from "@/components/patient-swiper";
import { useQuery } from "@tanstack/react-query";
import { Bell, Menu, X, Search, Filter, Users, Activity } from "lucide-react";
import { type Patient } from "@shared/schema";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PatientsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("all");

  const { data: patients = [], isLoading } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  // Filter patients based on search term and filter
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.disease?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.id.includes(searchTerm);
    
    const matchesFilter = filterBy === "all" || patient.status === filterBy;
    
    return matchesSearch && matchesFilter;
  });

  const getPatientsByDisease = (diseaseName: string) => {
    return patients.filter(p => p.disease === diseaseName).length;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-50 mobile-overlay md:hidden" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        
        {/* Mobile Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 md:hidden mobile-sidebar ${
          mobileMenuOpen ? 'open' : ''
        }`}>
          <Sidebar />
        </div>
        
        <main className="flex-1 overflow-auto">
          {/* Top Navigation */}
          <header className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-40 glass-morphism">
            <div className="flex items-center justify-between">
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              
              <div className="mobile-responsive-text">
                <h2 className="text-xl md:text-2xl font-bold" data-testid="patients-title">Patient Management</h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Managing {patients.length} patients with comprehensive health monitoring
                </p>
              </div>
              
              <div className="flex items-center gap-2 md:gap-4">
                <div className="relative">
                  <button 
                    className="p-2 rounded-lg hover:bg-muted transition-colors relative"
                    data-testid="button-notifications"
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center animate-pulse">
                      3
                    </span>
                  </button>
                </div>
                <div className="hidden sm:flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" 
                    alt="Dr. Sarah Johnson" 
                    className="w-10 h-10 rounded-full" 
                    data-testid="img-user-avatar"
                  />
                  <div>
                    <p className="font-medium" data-testid="text-user-name">Dr. Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Head of Cardiology</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-4 md:p-6 space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="gradient-card rounded-xl p-6 hover-lift">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <Users className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Patients</p>
                    <p className="text-2xl font-bold" data-testid="text-total-patients">{patients.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="gradient-card rounded-xl p-6 hover-lift">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-destructive rounded-xl flex items-center justify-center">
                    <Activity className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Critical Cases</p>
                    <p className="text-2xl font-bold text-destructive">
                      {patients.filter(p => p.status === "critical").length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="gradient-card rounded-xl p-6 hover-lift">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Activity className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Warning Cases</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {patients.filter(p => p.status === "warning").length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="gradient-card rounded-xl p-6 hover-lift">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                    <Activity className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Stable Patients</p>
                    <p className="text-2xl font-bold text-secondary">
                      {patients.filter(p => p.status === "stable").length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Disease Statistics */}
            <div className="gradient-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Disease Distribution</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Kidney Disease</p>
                  <p className="text-xl font-bold text-destructive">{getPatientsByDisease("Kidney Disease")}</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Malaria</p>
                  <p className="text-xl font-bold text-destructive">{getPatientsByDisease("Malaria")}</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Yellow Fever</p>
                  <p className="text-xl font-bold text-destructive">{getPatientsByDisease("Yellow Fever")}</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Typhoid</p>
                  <p className="text-xl font-bold text-orange-600">{getPatientsByDisease("Typhoid")}</p>
                </div>
              </div>
            </div>

            {/* Search and Filter Controls */}
            <div className="gradient-card rounded-xl p-6">
              <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search by name, ID, or disease..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                      data-testid="input-patient-search"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={filterBy === "all" ? "default" : "outline"}
                      onClick={() => setFilterBy("all")}
                      size="sm"
                      data-testid="button-filter-all"
                    >
                      All
                    </Button>
                    <Button
                      variant={filterBy === "critical" ? "destructive" : "outline"}
                      onClick={() => setFilterBy("critical")}
                      size="sm"
                      data-testid="button-filter-critical"
                    >
                      Critical
                    </Button>
                    <Button
                      variant={filterBy === "warning" ? "secondary" : "outline"}
                      onClick={() => setFilterBy("warning")}
                      size="sm"
                      data-testid="button-filter-warning"
                    >
                      Warning
                    </Button>
                    <Button
                      variant={filterBy === "stable" ? "secondary" : "outline"}
                      onClick={() => setFilterBy("stable")}
                      size="sm"
                      data-testid="button-filter-stable"
                    >
                      Stable
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredPatients.length} of {patients.length} patients
              </div>
            </div>

            {/* Patient Swiper */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : (
              <PatientSwiper patients={filteredPatients} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}