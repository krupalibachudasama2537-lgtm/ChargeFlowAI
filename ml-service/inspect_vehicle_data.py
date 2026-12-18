
import pandas as pd

file_path = "data/vehicle_specs/vehicle_specs.csv"

df = pd.read_csv(file_path)

print("\n========== DATASET INFORMATION ==========")
print("Shape:", df.shape)

print("\n========== VEHICLE RECORDS ==========")
print(df.head())

print("\n========== DATA TYPES ==========")
print(df.info())

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== DUPLICATE RECORDS ==========")
print(df.duplicated().sum())
