import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AccountPage() {
  const user = {
    name: "Alex Doe",
    email: "alex.doe@example.com",
    recentOrder: {
      id: "SCN-1024",
      date: "May 20, 2024",
      status: "Shipped",
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name}!</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Order</CardTitle>
          <CardDescription>Your most recent order summary.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold">Order #{user.recentOrder.id}</p>
              <p className="text-sm text-muted-foreground">Placed on {user.recentOrder.date}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{user.recentOrder.status}</p>
              <Button asChild variant="link" className="p-0 h-auto">
                <Link href="/account/orders">View Details</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <Button asChild variant="secondary" size="sm" className="mt-4">
            <Link href="/account/profile">Edit Profile</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
