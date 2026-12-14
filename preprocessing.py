
import pandas as pd

# Load dataset
df = pd.read_csv("student_performance.csv")

# Display first 5 records
print("Original Dataset:")
print(df.head())

# Check dataset information
print("\nDataset Information:")
df.info()

# Check missing values
print("\nMissing Values:")
print(df.isnull().sum())

# Check duplicates
print("\nDuplicate Records:")
print(df.duplicated().sum())

# Remove duplicate records
df = df.drop_duplicates()

# Check data types
print("\nData Types:")
print(df.dtypes)

# Statistical summary
print("\nStatistical Summary:")
print(df.describe())

# Save cleaned dataset
df.to_csv("cleaned_student_data.csv", index=False)

print("\nData Preprocessing Completed!")
