namespace exportengineering.Models
{
    /// <summary>Team members shown on the Team page and (in short form) on the Home page.</summary>
    public static class TeamData
    {
        public static readonly IReadOnlyList<TeamMember> Members = new List<TeamMember>
        {
            new()
            {
                Name = "Er. Anil Dhamala", Role = "Chairman, Civil Engineer", Photo = "~/images/chairman_image.jpg",
                Bio = "With 5+ years of experience in civil engineering, Er. Anil Dhamala leads our team with expertise in structural design and project management. His vision has established Expert Engineering Solution as a trusted name in engineering consulting.",
                Summary = "Leads our team with 5+ years of expertise in structural design and project management.",
                Phone = "+977 9860055040", Email = "anilldhamala@gmail.com",
            },
            new()
            {
                Name = "Er. Ashok Dhamala", Role = "Managing Director, IT Engineer", Photo = "~/images/ashok_dhamala.jpg",
                Bio = "Er. Ashok Dhamala brings extensive experience in IT and engineering management. His technical expertise and leadership ensure the smooth operation and innovation of our company.",
                Summary = "Drives the technical and operational excellence of our consulting practice.",
                Phone = "+977 9869192050", Email = "ashokdhamala35@gmail.com",
            },
            new()
            {
                Name = "Er. Aanand Rimal", Role = "Computer Science Engineer", Initials = "AR",
                Bio = "Specializing in computer engineering, Er. Aanand Rimal integrates technology and engineering solutions for our clients’ success.",
                Summary = "Integrates technology and engineering solutions to deliver smarter outcomes.",
                Phone = "+977 9849779958", Email = "aanandrimalo@gmail.com",
            },
            new()
            {
                Name = "Mr. Arbind Yadav", Role = "Legal Advisor", Photo = "~/images/arbind_yadav.jpg",
                Bio = "Mr. Arbind Yadav provides legal guidance and ensures all our projects comply with regulatory standards and best practices.",
                Summary = "Ensures every project complies with regulatory standards and best practices.",
                Phone = "+977 9854081020", Email = "arvindyadav@gmail.com",
            },
            new()
            {
                Name = "Mr. Kedar Gautam", Role = "Financial Advisor", Photo = "~/images/kedar_gautam.jpg",
                Bio = "Mr. Kedar Gautam manages our financial planning and strategy, supporting the company’s growth and stability.",
                Summary = "Manages our financial planning and strategy, supporting the company’s growth and stability.",
                Phone = "+977 9849290946", Email = "gautam.kedar09@gmail.com",
            },
        };

        /// <summary>Short cards (summary bio, no contact details) for the Home page preview.</summary>
        public static IEnumerable<TeamMember> Preview(int count) =>
            Members.Take(count).Select(m => new TeamMember
            {
                Name = m.Name, Role = m.Role, Photo = m.Photo, Initials = m.Initials, Bio = m.Summary,
            });
    }
}
