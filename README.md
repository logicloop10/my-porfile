# personal-portfolio-website

Static portfolio site: HTML, CSS, JavaScript. No build step.

## Run locally
Open `index.html` in a browser.

## Edit
- Replace placeholder text in `index.html` (search for `EDIT`, `Your college name`, `YOUR-USERNAME`).
- Colors and fonts are CSS variables at the top of `style.css`.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio-website.git
git push -u origin main
```

## Host on Amazon S3
1. S3 → Create bucket (unique name, e.g. `om-portfolio-site`). Untick "Block all public access".
2. Bucket → Properties → Static website hosting → Enable → Index document: `index.html`.
3. Bucket → Permissions → Bucket policy (replace the bucket name):
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::om-portfolio-site/*"
  }]
}
```
4. Upload `index.html`, `style.css`, `script.js`.
5. Open the "Bucket website endpoint" from the Properties tab.

S3 website endpoints are HTTP only. For HTTPS, put CloudFront in front of the bucket.

## Alternative: GitHub Pages
Repo → Settings → Pages → Deploy from branch → `main` / root.

## Contact form
Validation runs in the browser only. To receive messages, connect a service such as Formspree, or AWS API Gateway + Lambda + SES.
