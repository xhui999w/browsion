//! Smoke tests for the HTTP router shipped by Browsion v0.11.3.

use axum::{body::{to_bytes, Body}, http::{Request, StatusCode}, Router};
use browsion_lib::{api, config::AppConfig, state::AppState};
use serde_json::{json, Value};
use std::sync::Arc;
use tower::ServiceExt;

fn test_app() -> Router {
    api::app(Arc::new(AppState::new(AppConfig::default())), None)
}

async fn get(app: Router, uri: &str) -> (StatusCode, Vec<u8>) {
    let response = app
        .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
        .await
        .unwrap();
    let code = response.status();
    let body = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    (code, body.to_vec())
}

#[tokio::test]
async fn health_reports_ready() {
    let (status, body) = get(test_app(), "/api/health").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(serde_json::from_slice::<Value>(&body).unwrap(), json!({ "ok": true }));
}

#[tokio::test]
async fn profile_list_is_empty_and_missing_profile_returns_not_found() {
    let app = test_app();
    let (status, body) = get(app.clone(), "/api/profiles").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(serde_json::from_slice::<Value>(&body).unwrap(), json!([]));
    let (status, _) = get(app, "/api/profiles/does-not-exist").await;
    assert_eq!(status, StatusCode::NOT_FOUND);
}

#[tokio::test]
async fn settings_and_browser_source_routes_return_objects() {
    let app = test_app();
    for uri in ["/api/settings", "/api/browser-source"] {
        let (status, body) = get(app.clone(), uri).await;
        assert_eq!(status, StatusCode::OK, "{uri}");
        assert!(serde_json::from_slice::<Value>(&body).unwrap().is_object(), "{uri}");
    }
}
