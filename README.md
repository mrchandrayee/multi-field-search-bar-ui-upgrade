# Multi-Field Search Bar UI Upgrade — Video Recreation

Runnable vanilla HTML/CSS/JavaScript project recreated from the uploaded 13.27-second video.

## Screen elements from the video
- Heading: **MULTI-FIELD SEARCH BAR UI UPGRADE** and `HTML | CSS | JS`.
- Basic Multi-Field Search Bar:
  - Search Keyword input with search icon
  - Location select
  - Category select
  - Pink/red Search button
- Premium Multi-Field Search Bar:
  - Teal search icon and input
  - Custom Location dropdown
  - Custom Category dropdown
  - Teal gradient Search button
  - Cyan outline, glow and shadow.
- Visible locations: New Delhi, Mumbai, Bengaluru, Gwalior.
- Visible categories: Technology, Business, Design, Education.
- Footer/callout: “FOLLOW FOR MORE UI INSPIRATION”.

## Visible source fragments transcribed
The code preview shows `.dropdown-value`, `.dropdown-arrow`, `.dropdown-menu`, `.search-field`, `.dropdown-field`, `.search-button`, `.premium-search .search-button`, and a click handler toggling the `open` class on a field. The CSS preview visibly includes:
```css
.search-field {
  width: 100%;
  height: 56px;
  gap: 15px;
  padding: 0 8px;
}

.premium-search .search-button {
  background: linear-gradient(120deg, #36c6d5, #079bb0);
  box-shadow: 0 8px 18px rgba(13, 159, 180, 0.13);
}
```
The tiny source panels do not reveal every original line. Visible structures and styles are preserved in spirit and a complete interactive implementation is reconstructed around them.

## Working functionality
- Basic native location/category selects.
- Premium custom dropdowns with click selection.
- Dropdowns close when clicking outside or pressing Escape.
- Keyboard navigation in custom dropdowns.
- Both search forms validate that at least one field is selected/filled.
- Search displays a live summary of submitted filters.
- Clear summary action.
- Responsive layout and reduced-motion support.

## Run
Open `index.html` directly, or run:
```bash
python3 -m http.server 8000
```
Visit http://localhost:8000.

## Limitations
This is a front-end search UI demonstration. It does not connect to a search API, map/geolocation provider, database or backend search service.
