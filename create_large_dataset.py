import numpy as np
import pandas as pd

# Synthetic student performance dataset (300 records)
# Fixed seed so the same dataset is generated every time
rng = np.random.default_rng(42)

N = 300

# Step 1: Generate a hidden "ability" level so that the features are
# related to each other (like real students)
ability = rng.normal(0, 1, N)

# Step 2: Generate the input features with some natural variation
study_hours = np.clip(np.round(5.5 + 2.0 * ability + rng.normal(0, 1.6, N)), 1, 10)
attendance = np.clip(np.round(72 + 14 * ability + rng.normal(0, 9, N)), 30, 100)
previous_marks = np.clip(np.round(62 + 17 * ability + rng.normal(0, 8, N)), 25, 98)

# Step 3: Combine the features into a performance score
score = (
    0.50 * previous_marks
    + 0.25 * attendance
    + 0.25 * (study_hours * 10)
)

# Step 4: Add random noise so the result is not perfectly predictable
# (some hard-working students fail, some weak students pass)
score = score + rng.normal(0, 4.5, N)

# Step 5: Decide Pass / Fail using the median-like cut-off
cutoff = np.percentile(score, 42)
result = np.where(score >= cutoff, "Pass", "Fail")

df = pd.DataFrame({
    "Study_Hours": study_hours.astype(int),
    "Attendance": attendance.astype(int),
    "Previous_Marks": previous_marks.astype(int),
    "Result": result,
})

print(df.head(10))
print("\nDataset shape:", df.shape)
print("\nResult counts:")
print(df["Result"].value_counts())

df.to_csv("student_performance.csv", index=False)

print("\nLarge dataset created successfully!")