import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

const useJobManager = (printJobs, currentJob) => {

  const startPrinting = async () => {

    if (!printJobs || printJobs.length === 0) return;

    const job = printJobs[0];

    try {

      await updateDoc(
        doc(db, "print_jobs", job.id),
        { status: "printing" }
      );

    } catch (error) {

      console.error("Start printing error:", error);

    }

  };

  const stopPrinting = async () => {

    if (!currentJob) return;

    try {

      await updateDoc(
        doc(db, "print_jobs", currentJob.id),
        { status: "completed" }
      );

    } catch (error) {

      console.error("Stop printing error:", error);

    }

  };

  return {
    startPrinting,
    stopPrinting
  };

};

export default useJobManager;