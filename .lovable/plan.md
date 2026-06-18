## Plan: Permanent SEO Block for Non-Production Domains

### Goal
Dynamically inject `<meta name="robots" content="noindex, nofollow">` into the document `<head>` on every page load, **unless** the current hostname is `advancedau.com` or `www.advancedau.com`. This prevents staging/preview aliases from being indexed by search engines.

### Approach
Add a small, self-contained inline `<script>` directly into `index.html` inside the `<head>`. This script runs immediately when the HTML is parsed — before React mounts — ensuring crawlers (including Googlebot) see the tag as early as possible.

### Why index.html script instead of React Helmet
- Runs before hydration, so no flicker or race condition.
- No new dependency needed (`react-helmet-async` is not currently installed).
- Covers the initial HTML render for all routes instantly.

### Script logic
```javascript
(function() {
  var allowed = ['advancedau.com', 'www.advancedau.com'];
  if (allowed.indexOf(window.location.hostname) === -1) {
    var meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
  }
})();
```

### Files to modify
- `index.html` — insert the inline script immediately after the existing `<meta>` tags in `<head>`.

### Expected result
- Production (`advancedau.com`, `www.advancedau.com`): no robots meta injected — pages index normally.
- Staging / preview / local dev / any other hostname: `<meta name="robots" content="noindex, nofollow">` is injected on every page load, telling crawlers to drop and ignore the URL.

### Verification
- Check browser DevTools → Elements → `<head>` on the preview URL; confirm the robots meta tag is present (since the preview hostname is not `advancedau.com`).
- Check the same on `advancedau.com` (production) to confirm the tag is absent.