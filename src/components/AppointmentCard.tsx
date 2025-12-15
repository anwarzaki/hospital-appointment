import type { Appointment, AppointmentStatus } from '../types/appointment';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Clock, User, Video, MapPin, MoreVertical, Mail, Phone } from 'lucide-react';

interface AppointmentCardProps {
  appointment: Appointment;
  onStatusChange: (id: string, status: AppointmentStatus) => void;
}

const getStatusColor = (status: AppointmentStatus) => {
  switch (status) {
    case 'Confirmed':
      return 'bg-green-100 text-green-800';
    case 'Scheduled':
      return 'bg-blue-100 text-blue-800';
    case 'Upcoming':
      return 'bg-purple-100 text-purple-800';
    case 'Cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getModeIcon = (mode: string) => {
  switch (mode) {
    case 'Video Call':
      return <Video className="w-4 h-4" />;
    case 'In-Person':
      return <MapPin className="w-4 h-4" />;
    default:
      return <User className="w-4 h-4" />;
  }
};

export function AppointmentCard({ appointment, onStatusChange }: AppointmentCardProps) {
  const initials = appointment.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="appointment-card">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Avatar className="w-10 h-10 bg-blue-500">
              <AvatarFallback className="bg-blue-500 text-white text-sm">
                {initials}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-sm truncate">{appointment.name}</h3>
                <Badge className={`${getStatusColor(appointment.status)} text-xs px-2 py-0.5`}>
                  {appointment.status}
                </Badge>
              </div>
              
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  <span>{appointment.time} • {appointment.duration}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <User className="w-3 h-3" />
                  <span>{appointment.doctorName}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {getModeIcon(appointment.mode)}
                  <span>{appointment.mode}</span>
                </div>
                
                {appointment.reason && (
                  <div className="text-xs mt-2">
                    <span className="font-medium">Reason:</span> {appointment.reason}
                  </div>
                )}
                
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    <span className="text-xs">{appointment.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span className="text-xs">{appointment.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onStatusChange(appointment.id, 'Confirmed')}>
                Mark as Confirmed
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatusChange(appointment.id, 'Scheduled')}>
                Mark as Scheduled
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatusChange(appointment.id, 'Cancelled')}>
                Cancel Appointment
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}