import time
import json
import pandas as pd
import numpy as np
import lightgbm as lgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score, accuracy_score, f1_score, precision_score, recall_score

def run_benchmark():
    metrics = {}
    
    # 1. Load Data
    print("Loading dataset...")
    start_time = time.time()
    df = pd.read_csv('creditcard.csv')
    metrics['Data Load Time'] = f"{time.time() - start_time:.4f} seconds"
    
    X = df.drop('Class', axis=1)
    y = df['Class']
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # 2. Train Model
    print("Training LightGBM model...")
    train_data = lgb.Dataset(X_train, label=y_train)
    test_data = lgb.Dataset(X_test, label=y_test, reference=train_data)
    
    params = {
        'objective': 'binary',
        'metric': 'auc',
        'boosting_type': 'gbdt',
        'learning_rate': 0.05,
        'num_leaves': 31,
        'verbose': -1
    }
    
    start_time = time.time()
    model = lgb.train(
        params,
        train_data,
        num_boost_round=500,
        valid_sets=[test_data],
        callbacks=[lgb.early_stopping(stopping_rounds=20)]
    )
    metrics['Training Time'] = f"{time.time() - start_time:.4f} seconds"
    metrics['Best Iteration'] = model.best_iteration
    
    # 3. Evaluate
    print("Evaluating model...")
    y_pred_prob = model.predict(X_test, num_iteration=model.best_iteration)
    y_pred = (y_pred_prob > 0.5).astype(int)
    
    metrics['AUC-ROC'] = f"{roc_auc_score(y_test, y_pred_prob):.4f}"
    metrics['Accuracy'] = f"{accuracy_score(y_test, y_pred):.4f}"
    metrics['F1-Score'] = f"{f1_score(y_test, y_pred):.4f}"
    metrics['Precision'] = f"{precision_score(y_test, y_pred):.4f}"
    metrics['Recall'] = f"{recall_score(y_test, y_pred):.4f}"
    
    # 4. Inference Latency (1 row)
    print("Benchmarking inference latency...")
    single_row = X_test.iloc[[0]]
    start_time = time.time()
    model.predict(single_row, num_iteration=model.best_iteration)
    metrics['Inference latency (1 row)'] = f"{(time.time() - start_time) * 1000:.4f} ms"
    
    # 5. Inference Throughput (1000 rows)
    thousand_rows = X_test.iloc[:1000]
    start_time = time.time()
    model.predict(thousand_rows, num_iteration=model.best_iteration)
    metrics['Inference throughput (1000 rows)'] = f"{(time.time() - start_time) * 1000:.4f} ms"
    
    # Print results
    print("\n" + "="*50)
    print("BENCHMARK RESULTS (LightGBM on CPU)")
    print("="*50)
    for k, v in metrics.items():
        print(f"{k}: {v}")
    
    # Save to JSON
    with open('benchmark_result.json', 'w') as f:
        json.dump(metrics, f, indent=4)
    print("\nResults saved to benchmark_result.json")

if __name__ == "__main__":
    run_benchmark()
