"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  CheckCircle2,
  Edit3,
  KeyRound,
  MapPin,
  Store,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api, getErrorMessage } from "@/lib/axios";
import { getDisplayName } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

export function ProfileView() {
  const { user, isAuthenticated, loading, refreshUser, openAuthModal } =
    useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editAddressOpen, setEditAddressOpen] = useState(false);
  const [changePwOpen, setChangePwOpen] = useState(false);
  const [sellerGuideOpen, setSellerGuideOpen] = useState(false);
  const [createShopOpen, setCreateShopOpen] = useState(false);
  const [congratsOpen, setCongratsOpen] = useState(false);

  const [profileForm, setProfileForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [addressForm, setAddressForm] = useState({
    country: "",
    address: "",
    appartment: "",
    city: "",
    postcode: "",
    phone: "",
  });
  const [pwForm, setPwForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [shopForm, setShopForm] = useState({
    shopName: "",
    discription: "",
  });
  const [shopPhoto, setShopPhoto] = useState<File | null>(null);
  const [shopCover, setShopCover] = useState<File | null>(null);

  useEffect(() => {
    if (user) {
      setProfileForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phone: user.phone || "",
      });
      setAddressForm({
        country: user.country || "",
        address: user.address || "",
        appartment: user.appartment || "",
        city: user.city || "",
        postcode: user.postcode || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (searchParams.get("becomeSeller") === "1" && user && !user.seller) {
      setSellerGuideOpen(true);
    }
  }, [searchParams, user]);

  const updateProfile = useMutation({
    mutationFn: async (data: Record<string, string>) => {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => fd.append(k, v));
      return api.patch("/user/update-profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: async () => {
      await refreshUser();
      toast.success("Profile updated!");
      setEditProfileOpen(false);
      setEditAddressOpen(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const changePassword = useMutation({
    mutationFn: () =>
      api.post("/auth/change-password", {
        oldPassword: pwForm.oldPassword,
        newPassword: pwForm.newPassword,
      }),
    onSuccess: () => {
      toast.success("Password changed successfully!");
      setPwForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      setChangePwOpen(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const createShop = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      fd.append("shopName", shopForm.shopName);
      fd.append("discription", shopForm.discription);
      if (shopPhoto) fd.append("shopPhoto", shopPhoto);
      if (shopCover) fd.append("shopCoverPhoto", shopCover);
      return api.post("/seller", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: async () => {
      await refreshUser();
      setCreateShopOpen(false);
      setCongratsOpen(true);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  if (loading) return null;

  if (!isAuthenticated || !user) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center space-y-4 border">
        <h2 className="text-xl font-semibold">Please sign in to view your profile</h2>
        <Button onClick={() => openAuthModal("signin")} className="cursor-pointer">
          Sign In
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 text-primary font-bold text-2xl flex items-center justify-center">
            {getDisplayName(user).charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {getDisplayName(user)}
            </h1>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <Button
          onClick={() => {
            if (user.seller) {
              router.push("/seller");
            } else {
              setSellerGuideOpen(true);
            }
          }}
          className="cursor-pointer flex items-center gap-2"
        >
          <Store className="w-4 h-4" />
          {user.seller ? "Go to Seller Dashboard" : "Switch to Seller"}
        </Button>
      </div>

      {/* Account Information */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-primary" />
            Account Information
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditProfileOpen(true)}
            className="cursor-pointer flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-400 text-xs">First Name</p>
            <p className="font-medium text-gray-800">{user.firstName || "-"}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Last Name</p>
            <p className="font-medium text-gray-800">{user.lastName || "-"}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Phone</p>
            <p className="font-medium text-gray-800">{user.phone || "-"}</p>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Address
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditAddressOpen(true)}
            className="cursor-pointer flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-400 text-xs">Country</p>
            <p className="font-medium text-gray-800">{user.country || "-"}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">City / Postcode</p>
            <p className="font-medium text-gray-800">
              {[user.city, user.postcode].filter(Boolean).join(", ") || "-"}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Street Address</p>
            <p className="font-medium text-gray-800">
              {[user.address, user.appartment].filter(Boolean).join(", ") || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Security / Password */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary" />
            Settings
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Update your account password securely.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setChangePwOpen(true)}
          className="cursor-pointer"
        >
          Change Password
        </Button>
      </div>

      {/* Edit Profile Modal */}
      <Dialog open={editProfileOpen} onOpenChange={setEditProfileOpen}>
        <DialogContent className="sm:max-w-[460px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateProfile.mutate(profileForm);
            }}
            className="space-y-4 pt-2"
          >
            <Input
              placeholder="First Name"
              value={profileForm.firstName}
              onChange={(e) =>
                setProfileForm({ ...profileForm, firstName: e.target.value })
              }
            />
            <Input
              placeholder="Last Name"
              value={profileForm.lastName}
              onChange={(e) =>
                setProfileForm({ ...profileForm, lastName: e.target.value })
              }
            />
            <Input
              placeholder="Phone Number"
              value={profileForm.phone}
              onChange={(e) =>
                setProfileForm({ ...profileForm, phone: e.target.value })
              }
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditProfileOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={updateProfile.isPending}>
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Address Modal */}
      <Dialog open={editAddressOpen} onOpenChange={setEditAddressOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Address</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateProfile.mutate(addressForm);
            }}
            className="space-y-3 pt-2"
          >
            <Input
              placeholder="Country"
              value={addressForm.country}
              onChange={(e) =>
                setAddressForm({ ...addressForm, country: e.target.value })
              }
            />
            <Input
              placeholder="Address"
              value={addressForm.address}
              onChange={(e) =>
                setAddressForm({ ...addressForm, address: e.target.value })
              }
            />
            <Input
              placeholder="Apartment / Street"
              value={addressForm.appartment}
              onChange={(e) =>
                setAddressForm({ ...addressForm, appartment: e.target.value })
              }
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="City"
                value={addressForm.city}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, city: e.target.value })
                }
              />
              <Input
                placeholder="Postal Code"
                value={addressForm.postcode}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, postcode: e.target.value })
                }
              />
            </div>
            <Input
              placeholder="Phone"
              value={addressForm.phone}
              onChange={(e) =>
                setAddressForm({ ...addressForm, phone: e.target.value })
              }
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditAddressOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={updateProfile.isPending}>
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Change Password Modal */}
      <Dialog open={changePwOpen} onOpenChange={setChangePwOpen}>
        <DialogContent className="sm:max-w-[440px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pwForm.newPassword !== pwForm.confirmPassword) {
                toast.error("Passwords do not match");
                return;
              }
              changePassword.mutate();
            }}
            className="space-y-3 pt-2"
          >
            <Input
              type="password"
              placeholder="Current Password"
              value={pwForm.oldPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, oldPassword: e.target.value })
              }
              required
            />
            <Input
              type="password"
              placeholder="New Password (min 6 chars)"
              value={pwForm.newPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, newPassword: e.target.value })
              }
              required
            />
            <Input
              type="password"
              placeholder="Confirm New Password"
              value={pwForm.confirmPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, confirmPassword: e.target.value })
              }
              required
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setChangePwOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={changePassword.isPending}>
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Switch to Seller Guidelines Modal */}
      <Dialog open={sellerGuideOpen} onOpenChange={setSellerGuideOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Seller Guidelines</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>Before creating your wholesale shop on Ovanoa, please agree to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Provide accurate product pricing, MOQs, and wholesale specifications.</li>
              <li>Upload genuine National ID & Trade License documents for shop verification.</li>
              <li>Respond promptly and professionally to buyer inquiries in chat.</li>
              <li>List only legal, compliant, and authentic merchandise.</li>
            </ul>
            <div className="flex justify-end gap-2 pt-3">
              <Button
                variant="outline"
                onClick={() => setSellerGuideOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setSellerGuideOpen(false);
                  setCreateShopOpen(true);
                }}
              >
                Agree & Create Shop
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Shop Modal */}
      <Dialog open={createShopOpen} onOpenChange={setCreateShopOpen}>
        <DialogContent className="sm:max-w-[520px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Create Your Shop</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!shopForm.shopName.trim()) {
                toast.error("Shop name is required");
                return;
              }
              createShop.mutate();
            }}
            className="space-y-4 pt-2"
          >
            <div className="space-y-1">
              <label className="text-sm font-medium">Your Shop Name *</label>
              <Input
                value={shopForm.shopName}
                onChange={(e) =>
                  setShopForm({ ...shopForm, shopName: e.target.value })
                }
                placeholder="e.g. Global Trade Hub"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium">Upload Shop Photo</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setShopPhoto(e.target.files?.[0] || null)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Upload Cover Photo</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setShopCover(e.target.files?.[0] || null)}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Shop Description</label>
              <Textarea
                rows={4}
                value={shopForm.discription}
                onChange={(e) =>
                  setShopForm({ ...shopForm, discription: e.target.value })
                }
                placeholder="Tell buyers about your wholesale business..."
              />
            </div>
            <Button
              type="submit"
              disabled={createShop.isPending}
              className="w-full h-11"
            >
              {createShop.isPending ? "Creating..." : "Create Shop"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Congratulations Modal */}
      <Dialog open={congratsOpen} onOpenChange={setCongratsOpen}>
        <DialogContent className="sm:max-w-[440px] rounded-2xl text-center p-8">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">
              Congratulations!
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-500">
            Your shop has been created. Complete KYC verification inside My Shop to earn the Verified badge!
          </p>
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setCongratsOpen(false);
                router.push("/seller/my-shop");
              }}
            >
              Skip
            </Button>
            <Button
              className="flex-1"
              onClick={() => {
                setCongratsOpen(false);
                router.push("/seller/add-product");
              }}
            >
              Upload Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
