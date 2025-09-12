import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Palette, User, Settings, LogOut, HelpCircle, LogIn, UserPlus } from 'lucide-react';

interface HeaderProps {
  onNavigateToProfile: () => void;
  onShowOnboarding?: () => void;
  onShowLogin?: () => void;
}

export function Header({ onNavigateToProfile, onShowOnboarding, onShowLogin }: HeaderProps) {
  const { user, signOut } = useAuth();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center">
              <Palette className="size-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Tattoo Stencil Generator</h1>
              <p className="text-muted-foreground">Transform your designs into perfect stencils</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Help Button */}
            {onShowOnboarding && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onShowOnboarding}
                className="gap-2"
              >
                <HelpCircle className="size-4" />
                Help
              </Button>
            )}

            {/* Authenticated User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.user_metadata?.avatar_url} alt={user.user_metadata?.name} />
                      <AvatarFallback>
                        {user.user_metadata?.name ? getInitials(user.user_metadata.name) : 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex flex-col space-y-1 p-2">
                    <p className="text-sm font-medium leading-none">
                      {user.user_metadata?.name || 'User'}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onNavigateToProfile}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  {onShowOnboarding && (
                    <DropdownMenuItem onClick={onShowOnboarding}>
                      <HelpCircle className="mr-2 h-4 w-4" />
                      <span>Show Tutorial</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              /* Anonymous User Buttons */
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onShowLogin}
                  className="gap-2"
                >
                  <LogIn className="size-4" />
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={onShowLogin}
                  className="gap-2"
                >
                  <UserPlus className="size-4" />
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}