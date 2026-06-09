"use client";

import React, { useEffect, useState } from "react";

const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "BC0MnZg5es_mUncvjO_xELTZSBKa-JDnhSCUC0lyqlehNehNAAhfYiIjvBoRwuWFVC_v2Ikef1aHzlUGrdrcQx4";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001/api";


function urlB64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/\-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function PushManager() {
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermission(Notification.permission);
      checkExistingSubscription();
    }
  }, []);

  const checkExistingSubscription = async () => {
    if (!("serviceWorker" in navigator)) return;

    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      setIsSubscribed(!!subscription);
      if (subscription) {
        setStatusMessage("Active subscription found.");
      }
    } catch (err) {
      console.error("Error checking subscription:", err);
    }
  };

  const handleSubscribe = async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      setErrorMessage("Push notifications are not supported on this browser.");
      return;
    }

    setIsSubscribing(true);
    setErrorMessage("");
    setStatusMessage("Requesting browser notification permissions...");

    try {
      // 1. Request Permission
      const permissionResult = await Notification.requestPermission();
      setPermission(permissionResult);

      if (permissionResult !== "granted") {
        setErrorMessage("Permission not granted. Please enable notifications in your browser settings.");
        setIsSubscribing(false);
        return;
      }

      setStatusMessage("Registering with push service...");
      const registration = await navigator.serviceWorker.ready;

      // 2. Subscribe to Push Service
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlB64ToUint8Array(VAPID_PUBLIC_KEY),
      });

      setStatusMessage("Saving subscription on server...");

      // 3. Send Subscription to Laravel Backend
      const response = await fetch(`${API_URL}/subscriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(subscription),
      });

      if (!response.ok) {
        throw new Error("Failed to save subscription on backend API.");
      }

      setIsSubscribed(true);
      setStatusMessage("Successfully subscribed to push notifications!");
    } catch (err: any) {
      console.error("Subscription Error:", err);
      setErrorMessage(err.message || "An error occurred during subscription.");
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleUnsubscribe = async () => {
    if (!("serviceWorker" in navigator)) return;

    setIsSubscribing(true);
    setErrorMessage("");
    setStatusMessage("Unsubscribing...");

    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();

      if (subscription) {
        await subscription.unsubscribe();
        setIsSubscribed(false);
        setStatusMessage("Successfully unsubscribed from push notifications.");
      }
    } catch (err: any) {
      console.error("Unsubscribe Error:", err);
      setErrorMessage(err.message || "Failed to unsubscribe.");
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleSendTestNotification = async () => {
    setIsTesting(true);
    setErrorMessage("");
    setStatusMessage("Triggering test notification...");

    try {
      const response = await fetch(`${API_URL}/subscriptions/test-notify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          title: "Explore Amazing Destinations!",
          body: "This is a test push notification from your Tourist Guide application.",
          url: "/",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to trigger test notification.");
      }

      setStatusMessage("Test notification sent successfully!");
    } catch (err: any) {
      console.error("Test Notification Error:", err);
      setErrorMessage(err.message || "Failed to trigger test notification.");
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <section id="push-notifications" className="py-16 bg-white border-t border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-gray-900 via-teal-950 to-gray-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Test Push Notifications
            </h2>
            <p className="mt-4 text-teal-200 text-lg max-w-2xl leading-relaxed">
              Verify Web Push capabilities by subscribing this browser and triggering a test notification. This works even when the website is closed!
            </p>

            {/* Status Panel */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <span className="block text-sm text-teal-400 font-medium">Notification Permission Status:</span>
                <span className="mt-1 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white">
                  {permission === "default" && "⚠️ Not Requested (Default)"}
                  {permission === "granted" && "✅ Granted"}
                  {permission === "denied" && "❌ Denied (Blocked)"}
                </span>

                <div className="mt-6 flex flex-wrap gap-4">
                  {!isSubscribed ? (
                    <button
                      onClick={handleSubscribe}
                      disabled={isSubscribing}
                      className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl shadow-md hover:shadow-teal-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                      {isSubscribing ? "Subscribing..." : "Enable Push Notifications"}
                    </button>
                  ) : (
                    <button
                      onClick={handleUnsubscribe}
                      disabled={isSubscribing}
                      className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                      {isSubscribing ? "Processing..." : "Disable Notifications"}
                    </button>
                  )}

                  <button
                    onClick={handleSendTestNotification}
                    disabled={!isSubscribed || isTesting}
                    className="px-6 py-3 bg-white text-teal-950 hover:bg-gray-100 font-bold rounded-xl shadow-md transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {isTesting ? "Sending..." : "Test Notification"}
                  </button>
                </div>
              </div>

              {/* Status and Error Messages */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                <h4 className="text-sm font-bold text-teal-400">Activity Log</h4>
                <div className="mt-3 text-sm space-y-2 font-mono">
                  {statusMessage && (
                    <div className="text-emerald-300">
                      &gt; {statusMessage}
                    </div>
                  )}
                  {errorMessage && (
                    <div className="text-rose-400">
                      &gt; Error: {errorMessage}
                    </div>
                  )}
                  {!statusMessage && !errorMessage && (
                    <div className="text-gray-400">
                      &gt; Awaiting subscription action...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Decorative design */}
          <div className="absolute right-0 bottom-0 translate-x-1/3 translate-y-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
