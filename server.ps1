Add-Type -AssemblyName System.Net.HttpListener
$s = New-Object System.Net.HttpListener
$s.Prefixes.Add("http://localhost:3000/")
$s.Start()
$dir = "C:\Users\obadah\Desktop\avvera\tiryaq-store"
while ($s.IsListening) {
    $ctx = $s.GetContext()
    $path = $ctx.Request.Url.LocalPath.TrimStart("/")
    if ($path -eq "") { $path = "index.html" }
    $full = Join-Path $dir $path
    if (Test-Path $full) {
        $data = [System.IO.File]::ReadAllBytes($full)
        $ctx.Response.ContentType = "text/html; charset=utf-8"
        $ctx.Response.OutputStream.Write($data, 0, $data.Length)
    } else {
        $ctx.Response.StatusCode = 404
    }
    $ctx.Response.OutputStream.Close()
}
