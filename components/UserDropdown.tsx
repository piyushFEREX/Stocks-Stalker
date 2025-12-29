"use client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {Avatar, AvatarFallback, AvatarImage} from "./ui/avatar"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import NavItems from "./Navitems";

const UserDropdown = () => {
    const router = useRouter();
    const handleSignOut = () => {
        router.push('/sign-in');
    }
    const user = {name: 'John Doe', email: 'john@example.com'};
  return (
   <DropdownMenu>
    <DropdownMenuTrigger>
        <Button variant="ghost" className="flex items-center gap-3 text-grey-4 hover:text-yellow-300">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt={user.name} />
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-base text-grey-400 font-medium">{user.name}</span>
            <span className="text-xs text-gray-400">{user.email}</span>
          </div>
        </Button>
        </DropdownMenuTrigger>
    <DropdownMenuContent className="text-grey-400">
        <DropdownMenuLabel>
               <div className="flex relative items-center gap-3 py-3 ">
             <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt={user.name} />
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
             <div className=" flex flex-col">
            <span className="text-base text-grey-400 font-medium">{user.name}</span>
            <span className="text-sm text-grey-500">{user.email}</span>
          </div>
           
        </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-grey-400"/>
        <DropdownMenuItem onClick={handleSignOut} className="text-grey-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer"> 
           <LogOut className="mr-2 h-4 w-4 hidden sm:block"/> Logout
        </DropdownMenuItem>
         <DropdownMenuSeparator className=" hidden sm:block bg-grey-600"/>
         <nav className="sm:hidden">
          <NavItems/>
         </nav>
    </DropdownMenuContent>
   </DropdownMenu>
  )
}
 
export default UserDropdown
