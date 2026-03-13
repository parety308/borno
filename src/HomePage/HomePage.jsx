import { useEffect, useMemo, useState } from "react";
import Navbar from "../component/Navbar/Navbar";
import AdminMenu from "../component/AdminMenu/AdminMenu";
import AdminModal from "../component/AdminModal/AdminModal";
import Slider from "../component/Slider";
import Content from "../component/Content";
import { limit, updateDoc } from "firebase/firestore";

import img1 from "../assets/images - 1.jpg";
import img2 from "../assets/images - 2.jpg";
import img3 from "../assets/images - 3.jpg";

import {
  collection,
  doc,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import AdminSettings from "../component/AdminSettings/AdminSettings";

const HomePage = () => {

  const [time, setTime] = useState(new Date());

  const [adminOpen, setAdminOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const [code, setCode] = useState("");
  const [error, setError] = useState("");


  const [settings, setSettings] = useState({});
  const [currentJob, setCurrentJob] = useState(null);
  const [queue, setQueue] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  const slides = useMemo(() => [img1, img2, img3], []);
  const startPrinting = async () => {

    if (currentJob) return;

    if (queue.length === 0) return;

    const nextJob = queue[0];

    await updateDoc(
      doc(db, "print_jobs", nextJob.id),
      { status: "printing" }
    );

  };

  const completePrinting = async () => {

    if (!currentJob) return;

    await updateDoc(
      doc(db, "print_jobs", currentJob.id),
      { status: "completed" }
    );

  };
  /* Printer Settings Listener */
  useEffect(() => {

    const unsubscribe = onSnapshot(
      doc(db, "settings", "printer_settings"),
      (docSnap) => {

        if (docSnap.exists()) {
          setSettings(docSnap.data());
        }

      }
    );

    return () => unsubscribe();

  }, []);


  /* Print Jobs Listener */
  useEffect(() => {

    const q = query(
      collection(db, "print_jobs"),
      orderBy("createdAt"),
      limit(10)
    )

    const unsubscribe = onSnapshot(q, async (snapshot) => {

      const jobs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      const printingJob = jobs.find(job => job.status === "printing");
      const waitingJobs = jobs.filter(job => job.status === "waiting");

      /* AUTO START NEXT JOB */
      if (!printingJob && waitingJobs.length > 0 && currentJob === null) {

        const nextJob = waitingJobs[0];

        await updateDoc(
          doc(db, "print_jobs", nextJob.id),
          { status: "printing" }
        );

        return; // prevent duplicate state update

      }

      setCurrentJob(printingJob || null);
      setQueue(waitingJobs.slice(0, 3));

    });

    return () => unsubscribe();

  }, []);

  /* Live Clock */
  useEffect(() => {

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);

  }, []);




  /* Admin PIN verify */
  const verifyCode = () => {

    if (code === settings.adminPin) {

      setAdminOpen(true);
      setShowAuth(false);
      setCode("");
      setError("");

    } else {

      setError("Incorrect PIN");

    }

  };


  return (

    <div className="w-full min-h-screen bg-[#0f172a] text-white flex flex-col fixed">

      {/* Navbar */}
      <Navbar
        time={time}
        settings={settings}
        onAdminClick={() => setShowAuth(true)}
      />

      {/* Admin Menu */}
      {adminOpen && (
        <AdminMenu
          startPrinting={startPrinting}
          stopPrinting={completePrinting}
          openSettings={() => {
            setShowSettings(true);
            setAdminOpen(false);
          }}
          closeMenu={() => setAdminOpen(false)}
        />
      )}
      {/* Admin Login Modal */}
      {showAuth && (
        <AdminModal
          code={code}
          setCode={setCode}
          verifyCode={verifyCode}
          error={error}
          close={() => setShowAuth(false)}
        />
      )}

      {showSettings && (
        <AdminSettings
          settings={settings}
          setSettings={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Main Layout */}
      <div className="flex flex-1 gap-6 p-6">

        {/* Slider */}
        <div className="flex-1 bg-[#020617] rounded-xl overflow-hidden">
          <Slider slides={slides} />
        </div>

        {/* Queue + Current Job */}
        <div className="w-[35%] bg-[#020617] rounded-xl overflow-hidden">
          <Content
            settings={settings}
            currentJob={currentJob}
            queue={queue}
          />
        </div>

      </div>

    </div>

  );

};

export default HomePage;