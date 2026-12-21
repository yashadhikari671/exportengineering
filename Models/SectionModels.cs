using Microsoft.AspNetCore.Html;

namespace exportengineering.Models
{
    /// <summary>Top banner used on every inner page.</summary>
    public class PageHeroModel
    {
        public string Title { get; set; } = "";
        public string Subtitle { get; set; } = "";
        /// <summary>App-relative image path (e.g. "~/images/services-hero.png"). Null renders the soft, image-less variant.</summary>
        public string? Image { get; set; }
        public string? ImageAlt { get; set; }
        /// <summary>Inline style for the section, e.g. "min-height:480px;".</summary>
        public string? Style { get; set; }
        /// <summary>Optional extra markup rendered under the subtitle.</summary>
        public IHtmlContent? Extra { get; set; }
    }

    public class CtaLink
    {
        public string Text { get; set; } = "";
        public string Action { get; set; } = "Contact";
    }

    /// <summary>Dark call-to-action band shown at the bottom of most pages.</summary>
    public class CtaSectionModel
    {
        public string Title { get; set; } = "";
        public string Text { get; set; } = "";
        public CtaLink Primary { get; set; } = new();
        public CtaLink? Secondary { get; set; }
        /// <summary>Optional faint background image (app-relative path).</summary>
        public string? BackgroundImage { get; set; }
        /// <summary>Wrap the content in the scroll-reveal animation.</summary>
        public bool FadeIn { get; set; }
    }

    public class TeamMember
    {
        public string Name { get; set; } = "";
        public string Role { get; set; } = "";
        public string Bio { get; set; } = "";
        /// <summary>One-line bio used on the Home page preview.</summary>
        public string Summary { get; set; } = "";
        /// <summary>App-relative photo path; when null the initials are shown.</summary>
        public string? Photo { get; set; }
        public string Initials { get; set; } = "";
        public string? Phone { get; set; }
        public string? Email { get; set; }
    }
}
