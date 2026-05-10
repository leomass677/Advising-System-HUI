/**
 * useAIAdvisor Hook - React Hook for AI Advisor Integration
 * ===========================================================
 *
 * Provides a clean interface for calling the XGBoost AI Advisor API
 * from React components. Handles API calls, error handling, and
 * prediction caching.
 *
 * Usage:
 * const { predictions, loading, error, getPredictions } = useAIAdvisor();
 *
 * await getPredictions(studentId);
 */

import { useState, useCallback, useEffect } from "react";

// Types for AI predictions from XGBoost models
export interface AIPrediction {
  predicted_gpa: number;
  graduation_status: "Eligible" | "Not Eligible";
  risk_level: "Low" | "Medium" | "High";
  recommendation: string;
  confidence_scores: {
    gpa_mae?: number;
    risk_accuracy?: number;
    graduation_accuracy?: number;
  };
  model_version: string;
  prediction_id?: string;
  timestamp?: string;
}

export interface StudentAcademicData {
  student_id: string;
  name: string;
  programme: string;
  level: number;
  previous_gpas: number[];
  current_gpa: number;
  total_credits_earned: number;
  total_credits_required: number;
  core_credits_earned: number;
  core_credits_required: number;
  elective_credits_earned: number;
  elective_credits_required: number;
  failed_courses: number;
  repeated_courses: number;
  current_credit_load: number;
  mode_of_entry: string;
  academic_standing: string;
}

export interface UseAIAdvisorReturn {
  predictions: AIPrediction | null;
  loading: boolean;
  error: string | null;
  getPredictions: (studentId: string) => Promise<void>;
  clearCache: () => void;
}

/**
 * Custom hook for AI Advisor predictions
 *
 * Why XGBoost for this use case:
 * 1. Handles non-linear relationships in academic performance
 * 2. Captures interactions between features (e.g., credit load vs GPA trend)
 * 3. Robust to outliers (failed courses don't dominate predictions)
 * 4. Fast inference for real-time dashboard updates
 * 5. Built-in feature importance for explainability
 */
export const useAIAdvisor = (apiBaseUrl: string = ""): UseAIAdvisorReturn => {
  const [predictions, setPredictions] = useState<AIPrediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cache to avoid redundant API calls within same session
  const [predictionCache] = useState<Map<string, AIPrediction>>(new Map());

  /**
   * Fetch predictions from AI Advisor backend
   *
   * Flow:
   * 1. Check cache first
   * 2. Call /api/ai-advisor/predict endpoint
   * 3. Backend retrieves student data from Firestore
   * 4. XGBoost models make 3 concurrent predictions:
   *    - GPA Regression model: predicts next semester GPA
   *    - Risk Classification model: determines risk level
   *    - Graduation Eligibility model: binary classification
   * 5. Results are stored back in Firestore
   * 6. Recommendations generated based on predictions
   */
  const getPredictions = useCallback(
    async (studentId: string) => {
      // Check cache
      if (predictionCache.has(studentId)) {
        setPredictions(predictionCache.get(studentId) || null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/ai-advisor/predict`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ student_id: studentId }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.error || `HTTP error! status: ${response.status}`,
          );
        }

        const data: AIPrediction = await response.json();

        // Cache the prediction
        predictionCache.set(studentId, data);
        setPredictions(data);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch predictions";
        setError(errorMessage);
        console.error("AI Advisor prediction error:", err);
      } finally {
        setLoading(false);
      }
    },
    [apiBaseUrl, predictionCache],
  );

  /**
   * Clear cached predictions
   * Useful when student data changes significantly
   */
  const clearCache = useCallback(() => {
    predictionCache.clear();
    setPredictions(null);
    setError(null);
  }, [predictionCache]);

  return {
    predictions,
    loading,
    error,
    getPredictions,
    clearCache,
  };
};

/**
 * Fetch historical predictions for trend analysis
 */
export const fetchPredictionHistory = async (
  studentId: string,
  apiBaseUrl: string = "",
  limit: number = 10,
): Promise<AIPrediction[]> => {
  try {
    const response = await fetch(
      `/api/ai-advisor/predictions/${studentId}?limit=${limit}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.predictions || [];
  } catch (err) {
    console.error("Error fetching prediction history:", err);
    return [];
  }
};

/**
 * Fetch student academic data directly
 * Useful for debugging or data validation
 */
export const fetchStudentData = async (
  studentId: string,
  apiBaseUrl: string = "",
): Promise<StudentAcademicData | null> => {
  try {
    const response = await fetch(`/api/ai-advisor/student/${studentId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    console.error("Error fetching student data:", err);
    return null;
  }
};

/**
 * Helper function to interpret risk level
 */
export const getRiskColor = (riskLevel: string): string => {
  switch (riskLevel) {
    case "Low":
      return "text-green-600";
    case "Medium":
      return "text-yellow-600";
    case "High":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
};

/**
 * Helper function to get risk badge color
 */
export const getRiskBadgeVariant = (
  riskLevel: string,
): "default" | "secondary" | "destructive" | "outline" => {
  switch (riskLevel) {
    case "Low":
      return "secondary";
    case "Medium":
      return "default";
    case "High":
      return "destructive";
    default:
      return "outline";
  }
};
